using System.Net;
using System.Net.Http.Json;
using Backend.DTOs;
using Xunit;

namespace Backend.Tests;

public class ProjectAdminTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;
    private readonly TestWebApplicationFactory _factory;

    public ProjectAdminTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateProject_AsAdmin_ReturnsCreated()
    {
        //Arrange
        await TestAuthHelper.LoginAsAdminAsync(_client, _factory.Services);

        //Act
        var response = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = $"Admin test project {Guid.NewGuid()}",
            Beschrijving = "Project aangemaakt door een admin",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test/admin-project"
        });

        //Assert
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    [Fact]
    public async Task UpdateProject_AsAdmin_ReturnsOk()
    {
        await TestAuthHelper.LoginAsAdminAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = $"Admin project for update {Guid.NewGuid()}",
            Beschrijving = "Originele beschrijving",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test/admin-project"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<ProjectDto>();
        Assert.NotNull(created);

        var updateResponse = await _client.PutAsJsonAsync($"/api/projects/{created.Id}", new
        {
            Titel = "Gewijzigd door admin",
            Beschrijving = "Gewijzigde projectbeschrijving",
            Categorie = "Frontend",
            GitHubUrl = "https://github.com/test/admin-project-updated"
        });
        Assert.Equal(HttpStatusCode.OK, updateResponse.StatusCode);

        await _client.DeleteAsync($"/api/projects/{created.Id}");
    }

    [Fact]
    public async Task DeleteProject_AsAdmin_ReturnsNoContent()
    {
        await TestAuthHelper.LoginAsAdminAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = $"Admin project for deletion {Guid.NewGuid()}",
            Beschrijving = "Project dat door een admin wordt verwijderd",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test/admin-project"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<ProjectDto>();
        Assert.NotNull(created);

        var deleteResponse = await _client.DeleteAsync($"/api/projects/{created.Id}");
        Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);
    }
}
