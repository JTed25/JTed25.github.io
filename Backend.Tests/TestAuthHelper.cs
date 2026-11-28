using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

namespace Backend.Tests;

internal static class TestAuthHelper
{
    public static async Task LoginAsEditorAsync(HttpClient client, IServiceProvider services)
    {
        var email = $"{Guid.NewGuid()}@test.nl";
        const string password = "Test123!";

        using var scope = services.CreateScope();
        var userManager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();

        var user = new IdentityUser
        {
            UserName = email,
            Email = email
        };

        var createResult = await userManager.CreateAsync(user, password);
        Assert.True(createResult.Succeeded,
            string.Join("; ", createResult.Errors.Select(error => error.Description)));

        var roleResult = await userManager.AddToRoleAsync(user, "Editor");
        Assert.True(roleResult.Succeeded,
            string.Join("; ", roleResult.Errors.Select(error => error.Description)));

        var loginResponse = await client.PostAsJsonAsync("/api/auth/login", new
        {
            Email = email,
            Wachtwoord = password
        });

        Assert.Equal(HttpStatusCode.OK, loginResponse.StatusCode);
    }
}
