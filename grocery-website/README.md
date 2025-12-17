# Grocery Website

This project is a web application that displays a list of grocery items. It is built using Java and follows the MVC (Model-View-Controller) architecture. The application allows users to view grocery items categorized by type and provides a simple interface for interaction.

## Project Structure

```
grocery-website
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com
│   │   │       └── grocery
│   │   │           ├── controller
│   │   │           │   └── GroceryController.java
│   │   │           ├── model
│   │   │           │   ├── GroceryItem.java
│   │   │           │   └── Category.java
│   │   │           ├── repository
│   │   │           │   └── GroceryRepository.java
│   │   │           └── service
│   │   │               └── GroceryService.java
│   │   ├── resources
│   │   │   ├── application.properties
│   │   │   └── templates
│   │   │       ├── index.html
│   │   │       └── products.html
│   │   └── webapp
│   │       ├── WEB-INF
│   │       │   └── web.xml
│   │       ├── css
│   │       │   └── style.css
│   │       └── js
│   │           └── main.js
│   └── test
│       └── java
│           └── com
│               └── grocery
│                   └── GroceryApplicationTests.java
├── pom.xml
└── README.md
```

## Getting Started

### Prerequisites

- Java Development Kit (JDK) 11 or higher
- Apache Maven
- A web server (e.g., Apache Tomcat)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd grocery-website
   ```

3. Build the project using Maven:
   ```
   mvn clean install
   ```

### Running the Application

1. Deploy the generated WAR file to your web server (e.g., Tomcat).
2. Start the web server.
3. Access the application in your web browser at `http://localhost:8080/grocery-website`.

### Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.

### License

This project is licensed under the MIT License. See the LICENSE file for details.