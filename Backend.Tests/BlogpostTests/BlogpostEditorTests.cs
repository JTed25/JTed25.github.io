using System.Net;
using System.Net.Http.Json;
using Backend.DTOs;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Backend.Tests;

public class BlogpostEditorTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    private readonly WebApplicationFactory<Program> _factory;

    public BlogpostEditorTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateBlogpost_AsEditor_ReturnsCreated()
    {
        await TestAuthHelper.LoginAsEditorAsync(_client, _factory.Services);

        var blogpost = new
        {
            Titel = $"Test blogpost {Guid.NewGuid()}",
            Inhoud = "Test inhoud"
        };

        var response = await _client.PostAsJsonAsync("/api/blogposts", blogpost);

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

        var created = await response.Content.ReadFromJsonAsync<BlogpostDto>();
        Assert.NotNull(created);
        Assert.True(created.Id > 0);
        Assert.Equal(blogpost.Titel, created.Titel);

        await _client.DeleteAsync($"/api/blogposts/{created.Id}");
    }

    [Fact]
    public async Task UpdateBlogpost_AsEditor_ReturnsOk()
    {
        await TestAuthHelper.LoginAsEditorAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = "Blogpost voor update",
            Inhoud = "Originele inhoud"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<BlogpostDto>();
        Assert.NotNull(created);

        var updateResponse = await _client.PutAsJsonAsync($"/api/blogposts/{created.Id}", new
        {
            Titel = "Gewijzigde blogpost",
            Inhoud = "Gewijzigde inhoud"
        });

        Assert.Equal(HttpStatusCode.OK, updateResponse.StatusCode);

        var updated = await _client.GetFromJsonAsync<BlogpostDto>($"/api/blogposts/{created.Id}");
        Assert.NotNull(updated);
        Assert.Equal("Gewijzigde blogpost", updated.Titel);
        Assert.Equal("Gewijzigde inhoud", updated.Inhoud);

        await _client.DeleteAsync($"/api/blogposts/{created.Id}");
    }

    [Fact]
    public async Task DeleteBlogpost_AsEditor_ReturnsNoContent()
    {
        await TestAuthHelper.LoginAsEditorAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = "Blogpost voor verwijdering",
            Inhoud = "Deze blogpost wordt verwijderd"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<BlogpostDto>();
        Assert.NotNull(created);

        var deleteResponse = await _client.DeleteAsync($"/api/blogposts/{created.Id}");

        Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);
        Assert.Equal(HttpStatusCode.NotFound,
            (await _client.GetAsync($"/api/blogposts/{created.Id}")).StatusCode);
    }
}
