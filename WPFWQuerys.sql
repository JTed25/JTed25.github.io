USE PortfolioDb;

DECLARE @Email nvarchar(256) = N'jted25@test.nl';
DECLARE @RoleName nvarchar(256) = N'Editor';
DECLARE @UserId nvarchar(450);
DECLARE @RoleId nvarchar(450);

SELECT @UserId = Id
FROM dbo.AspNetUsers
WHERE NormalizedEmail = UPPER(@Email);

SELECT @RoleId = Id
FROM dbo.AspNetRoles
WHERE NormalizedName = UPPER(@RoleName);

IF @UserId IS NULL
    THROW 50000, 'Gebruiker niet gevonden.', 1;

IF @RoleId IS NULL
    THROW 50001, 'Rol niet gevonden.', 1;

BEGIN TRANSACTION;
DELETE FROM dbo.AspNetUserRoles WHERE UserId = @UserId;
INSERT INTO dbo.AspNetUserRoles (UserId, RoleId) VALUES (@UserId, @RoleId);
COMMIT;

SELECT
    @@SERVERNAME AS ServerName,
    SERVERPROPERTY('ProductVersion') AS ProductVersion;