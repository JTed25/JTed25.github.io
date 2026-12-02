using System.Net;
using Backend.Data;
using Backend.Entities;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Backend.Tests;

public class ProjectReadTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;
    private readonly TestWebApplicationFactory _factory;

    public ProjectReadTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetProjects_ReturnsOk()
    {
        //Arrange

        //Act
        var response = await _client.GetAsync("/api/projects");

        //Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetProjectById_ReturnsOk()
    {
        using var scope = _factory.Services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<PortfolioDbContext>();
        var project = new Project
        {
            Titel = "Test project for read",
            Beschrijving = "Project voor een lees-test",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test/project-read",
            Datum = DateTime.UtcNow
        };
        dbContext.Projects.Add(project);
        await dbContext.SaveChangesAsync();

        var response = await _client.GetAsync($"/api/projects/{project.Id}");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        dbContext.Projects.Remove(project);
        await dbContext.SaveChangesAsync();
    }

    [Fact]
    public async Task GetProjectById_Returns404()
    {
        //Arrange

        //Act
        var response = await _client.GetAsync("/api/projects/9999");

        //Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
