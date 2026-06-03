public class PatternMatchingSwitch {

    public static void main(String[] args) {

        Object obj = "Hello CTS";

        String result = switch (obj) {

            case String s -> "String value: " + s;

            case Integer i -> "Integer value: " + i;

            case Double d -> "Double value: " + d;

            case null -> "Null value";

            default -> "Unknown Type";
        };

        System.out.println(result);
    }
}