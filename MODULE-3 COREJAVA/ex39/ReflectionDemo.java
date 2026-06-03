import java.lang.reflect.Method;

class Student {

    public void display() {
        System.out.println("Hello from Reflection");
    }

    public void greet(String name) {
        System.out.println("Welcome " + name);
    }
}

public class ReflectionDemo {

    public static void main(String[] args) {

        try {

            Class<?> cls = Class.forName("Student");

            System.out.println("Methods in Student Class:");

            Method[] methods = cls.getDeclaredMethods();

            for (Method m : methods) {
                System.out.println(m.getName());
            }

            Object obj = cls.getDeclaredConstructor().newInstance();

            Method method = cls.getDeclaredMethod("display");

            method.invoke(obj);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}