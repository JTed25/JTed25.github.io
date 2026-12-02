using System.Net;
using Backend.Data;
using Backend.Entities;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Backend.Tests;

public class BlogpostReadTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;
    private readonly TestWebApplicationFactory _factory;

    public BlogpostReadTests(TestWebApplicationFactory factory)
    {
        _factory = factory;
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetBlogposts_ReturnsOk()
    {
        //Arrange 

        //Act
        var response = await _client.GetAsync("/api/blogposts");

        //Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetBlogpostById_ReturnsOk()
    {
        using var scope = _factory.Services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<PortfolioDbContext>();
        var blogpost = new Blogpost
        {
            Titel = "Test blogpost for read",
            Inhoud = "Blogpost voor een lees-test",
            Publicatiedatum = DateTime.UtcNow
        };
        dbContext.Blogposts.Add(blogpost);
        await dbContext.SaveChangesAsync();

        var response = await _client.GetAsync($"/api/blogposts/{blogpost.Id}");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        dbContext.Blogposts.Remove(blogpost);
        await dbContext.SaveChangesAsync();
    }

    [Fact]
    public async Task GetBlogpostById_Returns404()
    {
        //Arrange 

        //Act
        var response = await _client.GetAsync("/api/blogposts/9999");

        //Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
