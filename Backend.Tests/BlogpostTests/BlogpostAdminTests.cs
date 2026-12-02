using System.Net;
using System.Net.Http.Json;
using Backend.DTOs;
using Xunit;

namespace Backend.Tests;

public class BlogpostAdminTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;
    private readonly TestWebApplicationFactory _factory;

    public BlogpostAdminTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateBlogpost_AsAdmin_ReturnsCreated()
    {
        //Arrange
        await TestAuthHelper.LoginAsAdminAsync(_client, _factory.Services);

        //Act
        var response = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = $"Admin test blogpost {Guid.NewGuid()}",
            Inhoud = "Blogpost aangemaakt door een admin"
        });

        //Assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    [Fact]
    public async Task UpdateBlogpost_AsAdmin_ReturnsOk()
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
    public async Task DeleteBlogpost_AsAdmin_ReturnsNoContent()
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
