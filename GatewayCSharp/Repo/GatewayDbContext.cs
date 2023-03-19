using Microsoft.EntityFrameworkCore;

class GatewayDbContext: DbContext {
    public string ConnectionString {get;set;}="";
    public DbSet<Publication>? Publications {get;set;}

    protected override void OnConfiguring(DbContextOptionsBuilder builder) {
        builder.UseNpgsql(ConnectionString);
    }
}