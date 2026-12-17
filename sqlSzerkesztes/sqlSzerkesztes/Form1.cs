using MySqlConnector;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Data.SqlClient;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace sqlSzerkesztes
{
    public partial class Form1 : Form
    {
        private MySqlDataAdapter adapter;
        private DataTable dt;
        private MySqlCommandBuilder builder;
        private string aktualisTabla;

        public Form1()
        {
            InitializeComponent();

            label1.Visible = true;
            comboBox1.Visible = true;
            label3.Visible = true;

            comboBox1.DropDownStyle = ComboBoxStyle.DropDownList;
            
        }

        private void Form1_Load(object sender, EventArgs e)
        {
            comboBox1.Items.Clear();

            comboBox1.Items.Add("Étrend");
            comboBox1.Items.Add("Edzésterv");
            comboBox1.Items.Add("Vendégek");

            comboBox1.SelectedIndex = -1;
        }

        private void comboBox1_SelectedIndexChanged(object sender, EventArgs e)
        {
            if (comboBox1.SelectedIndex == -1)
                return;

            string kivalasztott = comboBox1.SelectedItem.ToString();

            switch (kivalasztott)
            {
                case "Étrendek":
                    TablaBetoltes("etrend");
                    break;

                case "Edzéstervek":
                    TablaBetoltes("edzestervek");
                    break;

                case "Vendégek":
                    TablaBetoltes("vendegek");
                    break;
            }
        }

        private void TablaBetoltes(string tabla)
        {
            Database db = new Database();

            try
            {
                aktualisTabla = tabla;

                using (var connection = db.GetConnection())
                {
                    connection.Open();

                    string sql = $"SELECT * FROM `{tabla}`";

                    adapter = new MySqlDataAdapter(sql, connection);

                    builder = new MySqlCommandBuilder(adapter);

                    dt = new DataTable();

                    adapter.Fill(dt);

                    dataGridView1.DataSource = dt;
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show("MySQL hiba: " + ex.Message);
            }
        }


        private void button1_Click(object sender, EventArgs e)
        {
            try
            {
                dataGridView1.EndEdit();

                Database db = new Database();

                using (var connection = db.GetConnection())
                {
                    connection.Open();

                    adapter.SelectCommand.Connection = connection;

                    builder = new MySqlCommandBuilder(adapter);

                    adapter.UpdateCommand = builder.GetUpdateCommand();
                    adapter.InsertCommand = builder.GetInsertCommand();
                    adapter.DeleteCommand = builder.GetDeleteCommand();

                    adapter.Update(dt);
                }

                MessageBox.Show("Sikeres mentés!");
            }
            catch (Exception ex)
            {
                MessageBox.Show("Mentési hiba: " + ex.Message);
            }
        }

    }
}