using System.Net;
using System.Net.Http.Json;
using Backend.DTOs;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Backend.Tests;

public class BlogpostAdminTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    private readonly WebApplicationFactory<Program> _factory;

    public BlogpostAdminTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task Admin_CreateBlogpost_ReturnsCreated()
    {
        await TestAuthHelper.LoginAsAdminAsync(_client, _factory.Services);

        var response = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = $"Admin test blogpost {Guid.NewGuid()}",
            Inhoud = "Blogpost aangemaakt door een admin"
        });

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    [Fact]
    public async Task Admin_UpdateBlogpost_ReturnsOk()
    {
        await TestAuthHelper.LoginAsAdminAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = $"Admin blogpost for update {Guid.NewGuid()}",
            Inhoud = "Originele inhoud"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<BlogpostDto>();
        Assert.NotNull(created);

        var updateResponse = await _client.PutAsJsonAsync($"/api/blogposts/{created.Id}", new
        {
            Titel = "Gewijzigd door admin",
            Inhoud = "Gewijzigde blogpostinhoud"
        });
        Assert.Equal(HttpStatusCode.OK, updateResponse.StatusCode);

        await _client.DeleteAsync($"/api/blogposts/{created.Id}");
    }

    [Fact]
    public async Task Admin_DeleteBlogpost_ReturnsNoContent()
    {
        await TestAuthHelper.LoginAsAdminAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = $"Admin blogpost for deletion {Guid.NewGuid()}",
            Inhoud = "Blogpost dat door een admin wordt verwijderd"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<BlogpostDto>();
        Assert.NotNull(created);

        var deleteResponse = await _client.DeleteAsync($"/api/blogposts/{created.Id}");
        Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);
    }
}
