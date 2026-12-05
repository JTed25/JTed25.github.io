using Microsoft.AspNetCore.Identity;
using System.Security.Claims;

namespace Backend.Features.Auth;

public static class GetCurrentUser
{
    public static RouteGroupBuilder MapCurrentUser(
        this RouteGroupBuilder group)
    {
        group.MapGet("/me", async (
            ClaimsPrincipal principal,
            UserManager<IdentityUser> userManager) =>
        {
            var user = await userManager.GetUserAsync(principal);
            if (user is null)
            {
                return Results.Unauthorized();
            }

            var roles = await userManager.GetRolesAsync(user);
            return Results.Ok(new
            {
                email = user.Email,
                roles
            });
        }).RequireAuthorization();

        return group;
    }
}
