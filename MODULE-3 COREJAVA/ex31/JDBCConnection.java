package ex31;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

public class JDBCConnection {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/ctsdb";
        String username = "root";
        String password = "Admin12345$";

        try {
Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con =
                    DriverManager.getConnection(
                            url,
                            username,
                            password);

            Statement stmt = con.createStatement();

            ResultSet rs =
                    stmt.executeQuery(
                            "SELECT * FROM students");

            System.out.println("Students Table");

            while (rs.next()) {

                System.out.println(
                        rs.getInt("id")
                        + " "
                        + rs.getString("name"));
            }

            con.close();

        } catch (Exception e) {

            e.printStackTrace();
        }
    }
}