// Setup the DataContext for Linq2DB
using LinqToDB;
using LinqToDB.Data;
using LinqToDB.DataProvider.SqlServer;
using TaskManagementAPI.Models;

namespace TaskManagementAPI.Data
{
    public class AppDataConnection : DataConnection
    {
        public AppDataConnection(IConfiguration configuration)
            : base(SqlServerTools.GetDataProvider(), GetConnectionStringOrThrow(configuration))
        {
        }
        
        private static string GetConnectionStringOrThrow(IConfiguration configuration)
        {
            var connectionString = configuration.GetConnectionString("DefaultConnection");
            if (string.IsNullOrEmpty(connectionString))
            {
                throw new InvalidOperationException(
                    "Connection string 'DefaultConnection' is not configured in appsettings.json. " +
                    $"Available keys: {string.Join(", ", configuration.AsEnumerable().Select(x => x.Key))}");
            }
            return connectionString;
        }
        
        public ITable<Models.Task> Tasks => this.GetTable<Models.Task>();
    }
}
