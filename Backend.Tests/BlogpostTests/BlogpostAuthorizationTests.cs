using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Backend.Tests;

public class BlogpostAuthorizationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public BlogpostAuthorizationTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateBlogpost_WithoutLogin_Returns401()
    {
        var response = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = "Test blogpost",
            Inhoud = "Test inhoud"
        });

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task UpdateBlogpost_WithoutLogin_Returns401()
    {
        var response = await _client.PutAsJsonAsync("/api/blogposts/1", new
        {
            Titel = "Gewijzigd",
            Inhoud = "Gewijzigde inhoud"
        });

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task DeleteBlogpost_WithoutLogin_Returns401()
    {
        var response = await _client.DeleteAsync("/api/blogposts/1");

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
}
