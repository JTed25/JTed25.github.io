using System.Net;
using Xunit;

namespace Backend.Tests;

public class ProjectReadTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;

    public ProjectReadTests(TestWebApplicationFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetProjects_ReturnsOk()
    {
        var response = await _client.GetAsync("/api/projects");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetProjectById_ReturnsOk()
    {
        var response = await _client.GetAsync("/api/projects/3");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetProjectById_Returns404()
    {
        var response = await _client.GetAsync("/api/projects/9999");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
