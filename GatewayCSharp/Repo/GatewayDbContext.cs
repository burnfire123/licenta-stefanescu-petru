using Microsoft.EntityFrameworkCore;

class GatewayDbContext: DbContext {
    public string ConnectionString {get;set;}="";
    public DbSet<Publication>? Publications {get;set;}

    protected override void OnConfiguring(DbContextOptionsBuilder builder) {
        builder.UseNpgsql(ConnectionString);
    }

    public override int SaveChanges()
    {
        AddTimestamps();
        return base.SaveChanges();
    }

    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken)
    {
        AddTimestamps();
        return await base.SaveChangesAsync();
    }

    private void AddTimestamps()
    {
        var entities = ChangeTracker.Entries()
            .Where(x => x.Entity is Entity && (x.State == EntityState.Added || x.State == EntityState.Modified));

        foreach (var entity in entities)
        {
            var now = DateTime.UtcNow;

            if (entity.State == EntityState.Added)
            {
                ((Entity)entity.Entity).CreatedAt = now;
            }
            ((Entity)entity.Entity).UpdatedAt = now;
        }
    }
}