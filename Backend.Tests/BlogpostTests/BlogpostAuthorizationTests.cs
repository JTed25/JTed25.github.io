using System.Net;
using System.Net.Http.Json;
using Xunit;

namespace Backend.Tests;

public class BlogpostAuthorizationTests : IClassFixture<TestWebApplicationFactory>
{
    private readonly HttpClient _client;

    public BlogpostAuthorizationTests(TestWebApplicationFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task CreateBlogpost_WithoutLogin_Returns401()
    {
        //Arrange

        //Act
        var response = await _client.PostAsJsonAsync("/api/blogposts", new
        {
            Titel = "Test blogpost",
            Inhoud = "Test inhoud"
        });

        //Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task UpdateBlogpost_WithoutLogin_Returns401()
    {
        //Arrange

        //Act
        var response = await _client.PutAsJsonAsync("/api/blogposts/1", new
        {
            Titel = "Gewijzigd",
            Inhoud = "Gewijzigde inhoud"
        });

        //Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task DeleteBlogpost_WithoutLogin_Returns401()
    {
        //Arrange

        //Act
        var response = await _client.DeleteAsync("/api/blogposts/1");

        //Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
}
