using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Backend.Tests;

public class BlogpostReadTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public BlogpostReadTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetBlogposts_ReturnsOk()
    {
        var response = await _client.GetAsync("/api/blogposts");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetBlogpostById_ReturnsOk()
    {
        var response = await _client.GetAsync("/api/blogposts/3");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetBlogpostById_Returns404()
    {
        var response = await _client.GetAsync("/api/blogposts/9999");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
