using System.Net;
using System.Net.Http.Json;
using Backend.DTOs;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Backend.Tests;

public class ProjectEditorTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    private readonly WebApplicationFactory<Program> _factory;

    public ProjectEditorTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateProject_AsEditor_ReturnsCreated()
    {
        await TestAuthHelper.LoginAsEditorAsync(_client, _factory.Services);

        var project = new
        {
            Titel = $"Test project {Guid.NewGuid()}",
            Beschrijving = "Test beschrijving",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test/project"
        };

        var response = await _client.PostAsJsonAsync("/api/projects", project);

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

        var created = await response.Content.ReadFromJsonAsync<ProjectDto>();
        Assert.NotNull(created);
        Assert.True(created.Id > 0);
        Assert.Equal(project.Titel, created.Titel);

        await _client.DeleteAsync($"/api/projects/{created.Id}");
    }

    [Fact]
    public async Task UpdateProject_AsEditor_ReturnsOk()
    {
        await TestAuthHelper.LoginAsEditorAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = "Project voor update",
            Beschrijving = "Originele beschrijving",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test/project"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<ProjectDto>();
        Assert.NotNull(created);

        var updateResponse = await _client.PutAsJsonAsync($"/api/projects/{created.Id}", new
        {
            Titel = "Gewijzigd project",
            Beschrijving = "Gewijzigde beschrijving",
            Categorie = "Frontend",
            GitHubUrl = "https://github.com/test/gewijzigd"
        });

        Assert.Equal(HttpStatusCode.OK, updateResponse.StatusCode);

        var updated = await _client.GetFromJsonAsync<ProjectDto>($"/api/projects/{created.Id}");
        Assert.NotNull(updated);
        Assert.Equal("Gewijzigd project", updated.Titel);
        Assert.Equal("Gewijzigde beschrijving", updated.Beschrijving);

        await _client.DeleteAsync($"/api/projects/{created.Id}");
    }

    [Fact]
    public async Task DeleteProject_AsEditor_ReturnsNoContent()
    {
        await TestAuthHelper.LoginAsEditorAsync(_client, _factory.Services);

        var createResponse = await _client.PostAsJsonAsync("/api/projects", new
        {
            Titel = "Project voor verwijdering",
            Beschrijving = "Dit project wordt verwijderd",
            Categorie = "Backend",
            GitHubUrl = "https://github.com/test/project"
        });
        Assert.Equal(HttpStatusCode.Created, createResponse.StatusCode);

        var created = await createResponse.Content.ReadFromJsonAsync<ProjectDto>();
        Assert.NotNull(created);

        var deleteResponse = await _client.DeleteAsync($"/api/projects/{created.Id}");

        Assert.Equal(HttpStatusCode.NoContent, deleteResponse.StatusCode);
        Assert.Equal(HttpStatusCode.NotFound,
            (await _client.GetAsync($"/api/projects/{created.Id}")).StatusCode);
    }
}
