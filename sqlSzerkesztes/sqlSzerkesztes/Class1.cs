using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MySqlConnector;

namespace sqlSzerkesztes
{

    

    public class Database
    {
        private readonly string connectionString =
            "Server=localhost;" +
            "Port=3306;" +
            "Database=webfit;" +
            "User ID=root;" +
            "Password=;";

        public MySqlConnection GetConnection()
        {
            return new MySqlConnection(connectionString);
        }
    }

}
