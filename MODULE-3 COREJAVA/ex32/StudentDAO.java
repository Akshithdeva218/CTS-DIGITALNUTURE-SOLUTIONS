package ex32;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class StudentDAO {

    public static void main(String[] args) {

        String url = "jdbc:mysql://localhost:3306/ctsdb";
        String username = "root";
        String password = "Admin12345$"; // your MySQL password

        try {

            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection con =
                    DriverManager.getConnection(
                            url,
                            username,
                            password);

            // INSERT

            String insertQuery =
                    "INSERT INTO students_jdbc VALUES (?, ?)";

            PreparedStatement insertStmt =
                    con.prepareStatement(insertQuery);

            insertStmt.setInt(1, 102);
            insertStmt.setString(2, "Akshith");

            int rowsInserted =
                    insertStmt.executeUpdate();

            System.out.println(
                    rowsInserted +
                    " record inserted");

            // UPDATE

            String updateQuery =
                    "UPDATE students_jdbc SET name=? WHERE id=?";

            PreparedStatement updateStmt =
                    con.prepareStatement(updateQuery);

            updateStmt.setString(1, "Akshith Deva");
            updateStmt.setInt(2, 101);

            int rowsUpdated =
                    updateStmt.executeUpdate();

            System.out.println(
                    rowsUpdated +
                    " record updated");

            con.close();

        } catch (Exception e) {

            e.printStackTrace();
        }
    }
}