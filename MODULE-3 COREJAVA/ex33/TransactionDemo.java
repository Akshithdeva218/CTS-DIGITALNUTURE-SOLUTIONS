package ex33;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class TransactionDemo {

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

            // Start transaction
            con.setAutoCommit(false);

            double amount = 1000;

            // Debit Account 1
            PreparedStatement debitStmt =
                    con.prepareStatement(
                            "UPDATE accounts SET balance = balance - ? WHERE id = ?");

            debitStmt.setDouble(1, amount);
            debitStmt.setInt(2, 1);

            debitStmt.executeUpdate();

            // Credit Account 2
            PreparedStatement creditStmt =
                    con.prepareStatement(
                            "UPDATE accounts SET balance = balance + ? WHERE id = ?");

            creditStmt.setDouble(1, amount);
            creditStmt.setInt(2, 2);

            creditStmt.executeUpdate();

            // Commit transaction
            con.commit();

            System.out.println("Transaction Successful!");

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}