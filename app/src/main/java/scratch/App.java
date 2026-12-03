package scratch;

public final class App {
    public static void main(String[] args) {
        System.out.println(message());
    }

    static String message() {
        return Greeter.greet("Gradle");
    }
}
