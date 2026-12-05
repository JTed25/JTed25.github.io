using Microsoft.AspNetCore.Identity;

namespace Backend.Features.Auth;

public static class Logout
{
    public static RouteGroupBuilder MapLogout(
        this RouteGroupBuilder group)
    {
        group.MapPost("/logout", async (
            SignInManager<IdentityUser> signInManager) =>
        {
            await signInManager.SignOutAsync();
            return Results.Ok();
        }).RequireAuthorization();

        return group;
    }
}
