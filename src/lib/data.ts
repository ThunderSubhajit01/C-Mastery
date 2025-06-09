
import type { Level, Exam, CodeExample, UserProgress } from '@/lib/types';
import { Variable, Sigma, Workflow, Puzzle, BadgeCheck, BookOpen, Brain, Binary, Repeat, ArrowRightLeft, Library, Pointer, SquareBrackets, Combine, TextQuote, MemoryStick, SearchCode, UnfoldVertical, Merge, IterationCcw } from 'lucide-react';

export const levels: Level[] = [
  {
    id: 'level-1',
    slug: 'introduction-to-c',
    title: 'Introduction to C',
    description: 'Start your C programming journey. Learn the basics, including syntax, variables, and data types.',
    icon: BookOpen,
    lessons: [
      {
        id: 'lesson-1-1',
        title: 'What is C?',
        content: 'C is a general-purpose, procedural computer programming language supporting structured programming, lexical variable scope, and recursion, with a static type system. It was designed to be compiled to provide low-level access to memory and language constructs that map efficiently to machine instructions—all with minimal runtime support.',
        estimatedTime: '10 mins',
        objectives: ['Understand the history and purpose of C.', 'Identify key features of C programming language.'],
      },
      {
        id: 'lesson-1-2',
        title: 'Setting up Your Environment',
        content: 'To start coding in C, you need a C compiler (like GCC) and a text editor or an Integrated Development Environment (IDE) like VS Code, Code::Blocks, or Dev-C++.',
        estimatedTime: '15 mins',
        objectives: ['Learn how to install a C compiler.', 'Understand the role of an IDE.'],
        exampleCode: `// This is a comment, it's ignored by the compiler
#include <stdio.h> // Standard Input/Output Library

// main is the entry point of every C program
int main() {
  printf("Hello, C-Mastery!\\n"); // prints text to the console
  return 0; // indicates successful execution
}`,
      },
      {
        id: 'lesson-1-3',
        title: 'Variables and Data Types',
        content: 'Variables are containers for storing data values. C has various data types like int, float, char, etc.',
        estimatedTime: '20 mins',
        objectives: ['Understand what variables are.', 'Learn about common C data types (int, float, char).', 'Practice declaring and initializing variables.'],
        exampleCode: `#include <stdio.h>

int main() {
  int age = 30; // integer type
  float salary = 55000.50; // floating-point type
  char initial = 'J'; // character type

  printf("Age: %d\\n", age);
  printf("Salary: %.2f\\n", salary); // .2f prints float with 2 decimal places
  printf("Initial: %c\\n", initial);

  return 0;
}`,
      },
      {
        id: 'lesson-1-4',
        title: 'Program Structure & Comments',
        content: 'Every C program has a specific structure. The `main()` function is where execution begins. Comments are used to explain code and are ignored by the compiler. Single-line comments start with `//` and multi-line comments are enclosed in `/* */`.',
        estimatedTime: '10 mins',
        objectives: ['Understand the `main()` function.', 'Learn how to write single-line and multi-line comments.'],
        exampleCode: `#include <stdio.h> // Preprocessor directive

/*
 * This is a multi-line comment.
 * It can span several lines.
 */
int main() { // This is the main function, program execution starts here
  // This is a single-line comment
  printf("Understanding program structure!\\n"); // Statement
  return 0; // Return statement
}`,
      },
      {
        id: 'lesson-1-5',
        title: 'Getting User Input with scanf',
        content: 'The `scanf()` function is used to read formatted input from the standard input (usually the keyboard). You need to provide a format specifier (like `%d` for int, `%f` for float, `%c` for char) and the memory address of the variable where the input should be stored (using the `&` operator).',
        estimatedTime: '15 mins',
        objectives: ['Learn to use `scanf()` to get input from the user.', 'Understand the use of format specifiers with `scanf()`.', 'Understand the use of the address-of operator `&` with `scanf()`.' ],
        exampleCode: `#include <stdio.h>

int main() {
  int age;
  float height;
  char middleInitial;

  printf("Enter your age (integer): ");
  scanf("%d", &age); // Read an integer

  printf("Enter your height in meters (float): ");
  scanf("%f", &height); // Read a float

  printf("Enter your middle initial: ");
  scanf(" %c", &middleInitial); // Note the space before %c to consume whitespace

  printf("Age: %d, Height: %.2f m, Middle Initial: %c\\n", age, height, middleInitial);

  return 0;
}`,
      },
    ],
  },
  {
    id: 'level-2',
    slug: 'operators-and-expressions',
    title: 'Operators and Expressions',
    description: 'Explore different types of operators in C and learn how to form expressions.',
    icon: Sigma,
    lessons: [
      {
        id: 'lesson-2-1',
        title: 'Arithmetic Operators',
        content: 'Arithmetic operators are used to perform mathematical calculations like addition, subtraction, multiplication, division, and modulus.',
        estimatedTime: '15 mins',
        objectives: ['Learn about +, -, *, /, % operators.', 'Practice using arithmetic operators in expressions.'],
        exampleCode: `#include <stdio.h>

int main() {
  int a = 10, b = 4;
  printf("a + b = %d\\n", a + b);
  printf("a - b = %d\\n", a - b);
  printf("a * b = %d\\n", a * b);
  printf("a / b = %d\\n", a / b); // Integer division
  printf("a %% b = %d\\n", a % b); // Modulus
  return 0;
}`,
      },
       {
        id: 'lesson-2-2',
        title: 'Relational and Logical Operators',
        content: 'Relational operators compare two values (e.g., ==, !=, >, <). Logical operators (&&, ||, !) combine or negate conditions.',
        estimatedTime: '20 mins',
        objectives: ['Understand relational operators for comparisons.', 'Learn logical operators for complex conditions.'],
        exampleCode: `#include <stdio.h>
#include <stdbool.h> // For bool type

int main() {
  int x = 5, y = 10;
  bool condition1 = (x < y); // true
  bool condition2 = (x == 5 && y > 5); // true
  bool condition3 = (x > 10 || y < 20); // true

  printf("x < y is %s\\n", condition1 ? "true" : "false");
  printf("x == 5 AND y > 5 is %s\\n", condition2 ? "true" : "false");
  printf("x > 10 OR y < 20 is %s\\n", condition3 ? "true" : "false");
  printf("NOT (x==y) is %s\\n", !(x==y) ? "true" : "false");
  return 0;
}`,
      },
      {
        id: 'lesson-2-3',
        title: 'Increment and Decrement Operators',
        content: 'C provides shorthand operators `++` (increment) and `--` (decrement) to increase or decrease a variable\'s value by 1. They can be used as prefix (`++var`) or postfix (`var++`). Prefix first changes the value, then uses it. Postfix first uses the value, then changes it.',
        estimatedTime: '15 mins',
        objectives: ['Understand `++` and `--` operators.', 'Differentiate between prefix and postfix usage.'],
        exampleCode: `#include <stdio.h>

int main() {
  int a = 5;
  int b = 5;
  int c, d;

  // Postfix increment: c gets a's original value (5), then a becomes 6
  c = a++;
  printf("Postfix: a = %d, c = %d\\n", a, c); // a = 6, c = 5

  // Prefix increment: b becomes 6, then d gets b's new value (6)
  d = ++b;
  printf("Prefix:  b = %d, d = %d\\n", b, d); // b = 6, d = 6

  int x = 10;
  x--; // x becomes 9
  printf("x after decrement: %d\\n", x);

  return 0;
}`,
      },
      {
        id: 'lesson-2-4',
        title: 'Assignment Operators',
        content: 'Assignment operators are used to assign values to variables. The basic assignment operator is `=`. C also offers shorthand assignment operators like `+=`, `-=`, `*=`, `/=`, `%=` which combine an arithmetic operation with assignment (e.g., `x += 5` is equivalent to `x = x + 5`).',
        estimatedTime: '15 mins',
        objectives: ['Understand basic assignment `=`.', 'Learn shorthand assignment operators (`+=`, `-=`, `*=`, `/=`, `%=`).'],
        exampleCode: `#include <stdio.h>

int main() {
  int x = 10;
  printf("Initial x = %d\\n", x);

  x += 5; // x = x + 5
  printf("x += 5  => x = %d\\n", x);

  x -= 3; // x = x - 3
  printf("x -= 3  => x = %d\\n", x);

  x *= 2; // x = x * 2
  printf("x *= 2  => x = %d\\n", x);

  x /= 4; // x = x / 4
  printf("x /= 4  => x = %d\\n", x);
  
  x %= 3; // x = x % 3
  printf("x %%= 3  => x = %d\\n", x);

  return 0;
}`,
      },
      {
        id: 'lesson-2-5',
        title: 'Bitwise Operators',
        content: 'Bitwise operators perform operations on individual bits of integer types. These include AND (&), OR (|), XOR (^), NOT (~), Left Shift (<<), and Right Shift (>>). They are often used in low-level programming.',
        estimatedTime: '25 mins',
        objectives: ['Understand the concept of bitwise operations.', 'Learn about &, |, ^, ~, <<, >> operators.', 'See examples of their usage.'],
        exampleCode: `#include <stdio.h>

int main() {
  unsigned char a = 5;  // 00000101
  unsigned char b = 9;  // 00001001

  printf("a = %d, b = %d\\n", a, b);
  printf("a & b = %d\\n", a & b);  // 00000001 (1)
  printf("a | b = %d\\n", a | b);  // 00001101 (13)
  printf("a ^ b = %d\\n", a ^ b);  // 00001100 (12)
  printf("~a = %u\\n", (unsigned char)~a); // To print correctly for u_char
  printf("a << 1 = %d\\n", a << 1); // 00001010 (10)
  printf("b >> 1 = %d\\n", b >> 1); // 00000100 (4)

  return 0;
}`,
      },
      {
        id: 'lesson-2-6',
        title: 'Operator Precedence and Associativity',
        content: 'Operator precedence determines the order in which operators are evaluated in an expression. Associativity defines the order for operators of the same precedence (left-to-right or right-to-left). Parentheses `()` can be used to override default precedence.',
        estimatedTime: '20 mins',
        objectives: ['Understand why operator precedence is important.', 'Learn the general order of common operators.', 'Understand left-to-right and right-to-left associativity.', 'Use parentheses to clarify or change evaluation order.'],
        exampleCode: `#include <stdio.h>

int main() {
  int a = 5, b = 10, c = 2;
  int result1 = a + b * c; // Multiplication has higher precedence than addition
                         // result1 = 5 + (10 * 2) = 5 + 20 = 25
  printf("a + b * c = %d\\n", result1);

  int result2 = (a + b) * c; // Parentheses override precedence
                         // result2 = (5 + 10) * 2 = 15 * 2 = 30
  printf("(a + b) * c = %d\\n", result2);

  int x = 10, y = 4, z = 2;
  int result3 = x / y * z; // Division and Multiplication have same precedence,
                         // evaluated left-to-right (associativity)
                         // result3 = (10 / 4) * 2 = 2 * 2 = 4 (integer division)
  printf("x / y * z = %d\\n", result3);
  
  // Assignment operators associate right-to-left
  int p, q, r_val; // Renamed r to r_val to avoid conflict if used elsewhere
  p = q = r_val = 100; // Equivalent to p = (q = (r_val = 100))
  printf("p = %d, q = %d, r_val = %d\\n", p, q, r_val);

  return 0;
}`,
      },
    ],
  },
  {
    id: 'level-3',
    slug: 'control-flow',
    title: 'Control Flow',
    description: 'Learn how to control the flow of execution in your C programs using if-else statements, loops, and switch cases.',
    icon: Workflow,
    lessons: [
      {
        id: 'lesson-3-1',
        title: 'If-Else Statements',
        content: 'If-else statements allow your program to make decisions based on conditions.',
        estimatedTime: '25 mins',
        objectives: ['Understand conditional execution with if, else if, and else.', 'Write programs that make decisions.'],
        exampleCode: `#include <stdio.h>

int main() {
  int number = -5;
  if (number > 0) {
    printf("Positive number.\\n");
  } else if (number < 0) {
    printf("Negative number.\\n");
  } else {
    printf("Zero.\\n");
  }
  return 0;
}`,
      },
      {
        id: 'lesson-3-2',
        title: 'Loops (for, while, do-while)',
        content: 'Loops are used to execute a block of code repeatedly. C provides for, while, and do-while loops.',
        estimatedTime: '30 mins',
        objectives: ['Learn how to use for loops for definite iteration.', 'Understand while and do-while loops for indefinite iteration.'],
        exampleCode: `#include <stdio.h>

int main() {
  // for loop
  printf("For loop:\\n");
  for (int i = 1; i <= 3; ++i) {
    printf("%d ", i);
  }
  printf("\\n");

  // while loop
  printf("While loop:\\n");
  int j = 1;
  while (j <= 3) {
    printf("%d ", j);
    ++j;
  }
  printf("\\n");
  
  // do-while loop
  printf("Do-While loop:\\n");
  int k = 1;
  do {
    printf("%d ", k); 
    ++k;
  } while (k <= 3);
  printf("\\n");

  return 0;
}`,
      },
      {
        id: 'lesson-3-3',
        title: 'The Switch Statement',
        content: 'The switch statement allows a variable to be tested for equality against a list of values (cases). It provides a multi-way branch. Each case is followed by the value to be compared to and a colon. The `break` statement is crucial to exit the switch block after a case is matched; otherwise, execution "falls through" to subsequent cases. The `default` case is optional and executes if no other case matches.',
        estimatedTime: '20 mins',
        objectives: ['Understand the syntax and purpose of the switch statement.', 'Learn how to use `case`, `break`, and `default` keywords.', 'Recognize situations where switch is preferable to multiple if-else if statements.'],
        exampleCode: `#include <stdio.h>

int main() {
  char grade = 'B';

  switch (grade) {
    case 'A':
      printf("Excellent!\\n");
      break;
    case 'B':
      printf("Well done\\n");
      break;
    case 'C':
      printf("You passed\\n");
      break;
    case 'F':
      printf("Better try again\\n");
      break;
    default:
      printf("Invalid grade\\n");
  }
  printf("Your grade is %c\\n", grade);

  return 0;
}`,
      },
      {
        id: 'lesson-3-4',
        title: 'Break and Continue Statements',
        content: 'The `break` statement, when encountered inside a loop (for, while, do-while) or switch statement, immediately terminates the loop/switch and transfers execution to the statement immediately following the loop/switch. The `continue` statement, when used in loops, skips the remaining statements in the current iteration and proceeds to the next iteration of the loop.',
        estimatedTime: '15 mins',
        objectives: ['Understand how `break` terminates a loop or switch statement.', 'Understand how `continue` skips the current iteration of a loop.', 'Differentiate the usage of `break` and `continue`.'],
        exampleCode: `#include <stdio.h>

int main() {
  printf("Using break:\\n");
  for (int i = 1; i <= 10; i++) {
    if (i == 5) {
      break; // Exit loop when i is 5
    }
    printf("%d ", i); // Prints 1 2 3 4
  }
  printf("\\nLoop finished after break.\\n\\n");

  printf("Using continue:\\n");
  for (int j = 1; j <= 5; j++) {
    if (j == 3) {
      continue; // Skip iteration when j is 3
    }
    printf("%d ", j); // Prints 1 2 4 5
  }
  printf("\\nLoop finished after continue.\\n");

  return 0;
}`,
      },
      {
        id: 'lesson-3-5',
        title: 'Nested Loops',
        content: `Loops can be placed inside other loops. This is called nesting. Nested loops are useful for working with multi-dimensional data structures like 2D arrays (matrices) or for generating patterns.
The outer loop controls the number of times the inner loop executes entirely. For each iteration of the outer loop, the inner loop completes all its iterations.`,
        estimatedTime: '20 mins',
        objectives: [
          'Understand the concept of nested loops.',
          'Write programs using nested `for` loops to iterate through 2D structures.',
          'Visualize the execution flow of nested loops.',
          'Create simple patterns using nested loops.'
        ],
        exampleCode: `#include <stdio.h>

int main() {
  int i, j;
  int rows = 3;
  int columns = 4;

  printf("Printing a 3x4 rectangle of asterisks:\\n");
  // Outer loop for rows
  for (i = 0; i < rows; i++) {
    // Inner loop for columns
    for (j = 0; j < columns; j++) {
      printf("* ");
    }
    printf("\\n"); // Newline after each row is printed
  }

  printf("\\nPrinting a simple multiplication table (up to 3x3):\\n");
  for (i = 1; i <= 3; i++) {      // Outer loop for the first number
    for (j = 1; j <= 3; j++) {  // Inner loop for the second number
      printf("%d x %d = %d\\t", i, j, i * j);
    }
    printf("\\n"); // Newline after each row of the table
  }

  return 0;
}`,
      },
      {
        id: 'lesson-3-6',
        title: 'The `goto` Statement',
        content: `The \`goto\` statement provides an unconditional jump from the \`goto\` to a labeled statement within the same function.
**Syntax**:
\`goto label_name;\`
...
\`label_name: statement;\`

While \`goto\` is part of the C language, its use is **heavily discouraged** in modern programming practices. Overuse of \`goto\` can lead to "spaghetti code," which is code that is difficult to read, understand, and maintain because its control flow is convoluted and jumps around unpredictably.
Structured programming constructs like \`if-else\`, \`switch\`, \`for\`, \`while\`, and functions generally provide clearer and more maintainable ways to control program flow.
There are very rare situations where \`goto\` might be considered (e.g., breaking out of multiple nested loops in C, though even then, refactoring into functions or using flags is often preferred). For learning purposes, it's important to know it exists but to prioritize structured alternatives.`,
        estimatedTime: '15 mins',
        objectives: [
          'Understand the syntax and basic behavior of the `goto` statement.',
          'Recognize the potential problems associated with `goto` (e.g., unmaintainable code).',
          'Understand why `goto` is generally avoided in favor of structured control flow statements.'
        ],
        exampleCode: `#include <stdio.h>

int main() {
  int num = 5;

  if (num % 2 == 0) {
    goto even_label;
  } else {
    goto odd_label;
  }

even_label:
  printf("%d is even.\\n", num);
  goto end_label; // Jump to the end to avoid printing odd message

odd_label:
  printf("%d is odd.\\n", num);
  // No goto needed here as it naturally flows to end_label

end_label:
  printf("End of program.\\n");
  
  // Note: This example is for demonstration.
  // A simple if-else without goto is much clearer:
  // if (num % 2 == 0) {
  //   printf("%d is even.\\n", num);
  // } else {
  //   printf("%d is odd.\\n", num);
  // }
  // printf("End of program.\\n");

  return 0;
}`,
      },
    ],
  },
  {
    id: 'level-4',
    slug: 'functions-in-c',
    title: 'Functions in C',
    description: 'Learn to write modular code using functions, understand scope, pass arguments, and explore recursion.',
    icon: Puzzle,
    lessons: [
      {
        id: 'lesson-4-1',
        title: 'Introduction to Functions',
        content: 'A function is a block of code that performs a specific task. Functions help in breaking down large programs into smaller, manageable, and reusable pieces. Key aspects include: \n1. Function Declaration (Prototype): Tells the compiler about the function\'s name, return type, and parameters. \n2. Function Definition: Provides the actual body of the function. \n3. Function Call: Executes the function. \nA function can return a value or return nothing (using `void` as return type).',
        estimatedTime: '25 mins',
        objectives: ['Understand the purpose and benefits of using functions.', 'Learn the syntax for function declaration, definition, and calling.', 'Understand `void` return type.'],
        exampleCode: `#include <stdio.h>

// Function declaration (prototype)
void greetUser(); // Declares a function that takes no arguments and returns nothing

int main() {
  printf("Inside main function.\\n");
  greetUser(); // Function call
  printf("Back in main function.\\n");
  return 0;
}

// Function definition
void greetUser() {
  printf("Hello, C-Mastery Learner! Welcome to functions.\\n");
}`,
      },
      {
        id: 'lesson-4-2',
        title: 'Function Parameters and Return Values',
        content: 'Functions can accept data through parameters (arguments) and can return a single value to the caller. When arguments are passed to a function, it\'s typically "pass-by-value", meaning a copy of the argument\'s value is passed to the function, so modifications to the parameter inside the function do not affect the original argument in the caller. The `return` statement is used to send a value back from the function.',
        estimatedTime: '30 mins',
        objectives: ['Learn how to define functions with parameters.', 'Understand how to pass arguments during a function call.', 'Learn how to return a value from a function using the `return` statement.', 'Understand the concept of pass-by-value.'],
        exampleCode: `#include <stdio.h>

// Function declaration with parameters and return type
int addNumbers(int num1, int num2);
void printMessage(char message[]); // Example with array (string) parameter

int main() {
  int a = 10, b = 20;
  int sum;

  sum = addNumbers(a, b); // Call function and pass arguments
  printf("The sum of %d and %d is: %d\\n", a, b, sum);
  
  char myMsg[] = "Functions are fun!";
  printMessage(myMsg); // Passing a string (char array)

  return 0;
}

// Function definition for addNumbers
int addNumbers(int num1, int num2) {
  int result = num1 + num2;
  return result; // Return the sum
}

// Function definition for printMessage
void printMessage(char message[]) {
  printf("Message from function: %s\\n", message);
}`,
      },
      {
        id: 'lesson-4-3',
        title: 'Scope and Lifetime of Variables',
        content: 'The scope of a variable determines where in the program it can be accessed. \n- **Local variables** are declared inside a function or block and can only be used within that function/block. They are created when the function/block is entered and destroyed when exited (automatic storage duration). \n- **Global variables** are declared outside all functions and can be accessed from any function in the program. Their lifetime is the entire duration of the program. \n- **Static local variables** are declared with the `static` keyword inside a function. They retain their value between function calls, and are initialized only once. Their scope is local to the function.',
        estimatedTime: '25 mins',
        objectives: [
          'Understand the difference between local and global variable scope.',
          'Learn about the `static` keyword for variables within functions.',
          'Recognize the implications of variable lifetime (automatic vs. static storage duration).',
          'Understand potential issues with overuse of global variables (e.g., reduced readability, naming conflicts).'
        ],
        exampleCode: `#include <stdio.h>

int globalVar = 100; // Global variable

void demoFunction() {
  int localVar = 10; // Local variable, reinitialized each call
  static int staticVar = 0; // Static local variable, initialized once

  localVar++;
  staticVar++;
  globalVar++;

  printf("Inside demoFunction: localVar = %d, staticVar = %d, globalVar = %d\\n", localVar, staticVar, globalVar);
}

int main() {
  printf("Initial globalVar = %d\\n", globalVar);

  demoFunction(); // localVar = 11, staticVar = 1, globalVar = 101
  demoFunction(); // localVar = 11 (reinitialized), staticVar = 2, globalVar = 102
  demoFunction(); // localVar = 11 (reinitialized), staticVar = 3, globalVar = 103
  
  printf("Final globalVar = %d\\n", globalVar);
  // printf("%d", localVar); // Error: localVar is not accessible here (out of scope)

  return 0;
}`,
      },
      {
        id: 'lesson-4-4',
        title: 'Recursion',
        content: 'Recursion is a programming technique where a function calls itself to solve a smaller instance of the same problem. A recursive function must have: \n1. **Base Case(s):** A condition that stops the recursion (e.g., factorial of 0 is 1). Without a base case, the function would call itself indefinitely, leading to a stack overflow error. \n2. **Recursive Step:** The part of the function where it calls itself with modified arguments, moving closer to the base case. \nRecursion can lead to elegant solutions for problems that have a repetitive structure, but it can sometimes be less efficient than iterative solutions due to function call overhead.',
        estimatedTime: '30 mins',
        objectives: [
          'Understand the concept of recursion.',
          'Identify base cases and recursive steps in a recursive function.',
          'Write a simple recursive function (e.g., factorial).',
          'Be aware of potential issues like stack overflow and performance considerations.'
        ],
        exampleCode: `#include <stdio.h>

// Recursive function to calculate factorial
unsigned long long factorial(int n) {
  // Base case: factorial of 0 or 1 is 1
  if (n == 0 || n == 1) {
    return 1;
  } 
  // Recursive step: n * factorial of (n-1)
  else {
    return n * factorial(n - 1);
  }
}

int main() {
  int num = 5;
  printf("Factorial of %d is %llu\\n", num, factorial(num)); // Output: 120

  num = 0;
  printf("Factorial of %d is %llu\\n", num, factorial(num)); // Output: 1
  
  // Example with a larger number, be mindful of stack overflow for very large n
  // num = 20; 
  // printf("Factorial of %d is %llu\\n", num, factorial(num)); 

  return 0;
}`,
      },
      {
        id: 'lesson-4-5',
        title: 'Passing Arrays to Functions',
        content: 'When an array is passed to a function in C, what is actually passed is the memory address of its first element (it "decays" to a pointer). This means the function operates on the original array, not a copy. Therefore, modifications made to the array elements inside the function will affect the original array in the calling code. \nSince the function only receives the address of the first element, it doesn\'t automatically know the size of the array. It\'s common practice to pass the array\'s size as a separate argument to the function.',
        estimatedTime: '20 mins',
        objectives: [
          'Learn how to declare function parameters for arrays.',
          'Understand that array names decay to pointers when passed to functions.',
          'Practice passing array sizes as a separate argument to functions.',
          'Observe how changes to array elements within a function affect the original array.'
        ],
        exampleCode: `#include <stdio.h>

// Function to print array elements
// arr[] is equivalent to *arr (pointer notation)
void printArray(int arr[], int size) {
  printf("Array elements: ");
  for (int i = 0; i < size; i++) {
    printf("%d ", arr[i]);
  }
  printf("\\n");
}

// Function to modify array elements (e.g., double each element)
void doubleArrayElements(int arr[], int size) {
  for (int i = 0; i < size; i++) {
    arr[i] = arr[i] * 2; // Modifies the original array
  }
}

int main() {
  int numbers[] = {1, 2, 3, 4, 5};
  int size = sizeof(numbers) / sizeof(numbers[0]);

  printf("Original array:\\n");
  printArray(numbers, size);

  doubleArrayElements(numbers, size);

  printf("Array after modification by function:\\n");
  printArray(numbers, size); // Shows modified elements

  return 0;
}`,
      },
      {
        id: 'lesson-4-6',
        title: 'Standard Library Functions',
        content: 'C provides a rich set of functions in its standard library, declared in various header files. These functions offer pre-built solutions for common tasks.\n- **`<stdio.h>`**: For input/output operations (e.g., `printf`, `scanf`, `fopen`, `fclose`).\n- **`<string.h>`**: For string manipulation (e.g., `strlen`, `strcpy`, `strcat`, `strcmp`).\n- **`<math.h>`**: For mathematical operations (e.g., `sqrt`, `pow`, `sin`, `cos`, `log`).\n- **`<stdlib.h>`**: For general utilities (e.g., memory allocation `malloc`/`free`, random number generation `rand`/`srand`, type conversion `atoi`/`atof`).\nUsing library functions saves time and often provides optimized and well-tested code.',
        estimatedTime: '25 mins',
        objectives: [
          'Become familiar with common C standard library header files.',
          'Learn to use some key functions from `<stdio.h>`, `<string.h>`, and `<math.h>`.',
          'Understand the importance of including the correct header files.',
          'Appreciate the benefits of using standard library functions.'
        ],
        exampleCode: `#include <stdio.h>
#include <string.h> // For string functions
#include <math.h>   // For math functions

int main() {
  // String functions from <string.h>
  char str1[20] = "Hello";
  char str2[10] = "World";
  char str3[20];

  strcpy(str3, str1); // Copy str1 to str3
  printf("strcpy(str3, str1): %s\\n", str3);

  strcat(str1, " "); // Concatenate " " to str1
  strcat(str1, str2); // Concatenate str2 to str1
  printf("strcat(str1, str2): %s\\n", str1);

  printf("strlen(str1): %zu\\n", strlen(str1)); // Length of str1 (size_t type)

  // Math functions from <math.h>
  double num = 16.0;
  printf("Square root of %.2f is %.2f\\n", num, sqrt(num));
  printf("2 raised to the power of 4 is %.2f\\n", pow(2, 4));

  return 0;
}`,
      },
      {
        id: 'lesson-4-7',
        title: 'Function Pointers',
        content: `A function pointer is a variable that stores the memory address of a function. This allows functions to be passed as arguments to other functions, returned from functions, and stored in arrays.\n**Declaration**: \`return_type (*pointer_name)(parameter_types);\`\n**Assignment**: \`pointer_name = function_name;\` or \`pointer_name = &function_name;\`\n**Calling**: \`(*pointer_name)(arguments);\` or \`pointer_name(arguments);\`\nFunction pointers are powerful for creating flexible and generic code, such as implementing callback mechanisms or dispatch tables.`,
        estimatedTime: '35 mins',
        objectives: [
          'Understand what function pointers are and why they are used.',
          'Learn the syntax for declaring, initializing, and calling function pointers.',
          'See how function pointers can be used to pass functions as arguments (callbacks).',
        ],
        exampleCode: `#include <stdio.h>

// A simple function
void greet(char *name) {
    printf("Hello, %s!\\n", name);
}

// Another function with the same signature
void farewell(char *name) {
    printf("Goodbye, %s!\\n", name);
}

// A function that takes a function pointer as an argument
void executeGreeting(void (*greetingFunction)(char *), char *personName) {
    printf("Executing greeting function...\\n");
    greetingFunction(personName); // Call the function via the pointer
}

int main() {
    // Declare a function pointer
    void (*funcPtr)(char *);

    // Assign address of greet to funcPtr
    funcPtr = greet;
    // Call greet via funcPtr
    funcPtr("Alice"); // or (*funcPtr)("Alice");

    // Assign address of farewell to funcPtr
    funcPtr = farewell;
    // Call farewell via funcPtr
    funcPtr("Bob");

    printf("\\nUsing function pointer as callback:\\n");
    executeGreeting(greet, "Charlie");
    executeGreeting(farewell, "David");

    return 0;
}`,
      },
    ],
  },
  {
    id: 'level-5',
    slug: 'arrays-pointers-strings',
    title: 'Arrays, Pointers, and Strings',
    description: 'Dive into memory management with pointers, master arrays, and learn to manipulate strings in C.',
    icon: Binary,
    lessons: [
      {
        id: 'lesson-5-1',
        title: 'Introduction to Arrays',
        content: `An array is a collection of items of the same data type stored at contiguous memory locations. Elements are accessed using an index (starting from 0).\n**Declaration**: \`data_type array_name[array_size];\`\n**Initialization**: Can be done at declaration, e.g., \`int numbers[5] = {10, 20, 30, 40, 50};\` or later using a loop.\nArrays are fundamental for storing lists of data, like a list of scores or names.`,
        estimatedTime: '25 mins',
        objectives: [
          'Understand what an array is and its purpose.',
          'Learn how to declare and initialize one-dimensional arrays.',
          'Access individual array elements using indices.',
          'Iterate through arrays using loops.'
        ],
        exampleCode: `#include <stdio.h>

int main() {
  // Declare and initialize an array of 5 integers
  int scores[5] = {85, 92, 78, 95, 88};
  int i;

  // Accessing and printing array elements
  printf("Scores:\\n");
  for (i = 0; i < 5; i++) {
    printf("Element at index %d: %d\\n", i, scores[i]);
  }

  // Modifying an array element
  scores[2] = 80; // Change the score at index 2
  printf("\\nAfter modification, score at index 2: %d\\n", scores[2]);

  // Initialize an array without specifying size (compiler calculates it)
  char vowels[] = {'A', 'E', 'I', 'O', 'U'};
  printf("\\nVowels: ");
  for (i = 0; i < sizeof(vowels)/sizeof(vowels[0]); i++) {
      printf("%c ", vowels[i]);
  }
  printf("\\n");

  return 0;
}`,
      },
      {
        id: 'lesson-5-2',
        title: 'Multi-dimensional Arrays',
        content: `A multi-dimensional array can be thought of as an array of arrays. The most common is a 2D array, which is like a table or grid with rows and columns.\n**Declaration**: \`data_type array_name[rows][columns];\`\n**Initialization**: \`int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};\`\nElements are accessed using two indices: \`matrix[row_index][column_index]\`. They are stored row-by-row in memory.`,
        estimatedTime: '30 mins',
        objectives: [
          'Understand the concept of multi-dimensional arrays, focusing on 2D arrays.',
          'Learn how to declare and initialize 2D arrays.',
          'Access elements in a 2D array using row and column indices.',
          'Use nested loops to iterate through 2D arrays.'
        ],
        exampleCode: `#include <stdio.h>

int main() {
  // Declare and initialize a 2x3 matrix (2 rows, 3 columns)
  int matrix[2][3] = {
    {10, 20, 30},  // Row 0
    {40, 50, 60}   // Row 1
  };
  int i, j;

  printf("Matrix elements:\\n");
  for (i = 0; i < 2; i++) { // Iterate through rows
    for (j = 0; j < 3; j++) { // Iterate through columns
      printf("matrix[%d][%d] = %d  ", i, j, matrix[i][j]);
    }
    printf("\\n"); // Newline after each row
  }
  
  // Accessing a specific element
  printf("\\nElement at matrix[1][1]: %d\\n", matrix[1][1]); // Output: 50

  return 0;
}`,
      },
      {
        id: 'lesson-5-3',
        title: 'Introduction to Pointers',
        content: `A pointer is a variable that stores the memory address of another variable. Pointers are one of C's most powerful and distinctive features.\n- **Address-of operator (\`&\`)**: Returns the memory address of a variable.\n- **Dereference operator (\`*\`)**: Also known as the indirection operator, it accesses the value stored at the memory address held by a pointer.\n**Declaration**: \`data_type *pointer_name;\` (e.g., \`int *ptr;\` declares a pointer to an integer).\n**Initialization**: \`ptr = &variable_name;\``,
        estimatedTime: '35 mins',
        objectives: [
          'Understand what a pointer is and why it is used.',
          'Learn about the address-of (`&`) and dereference (`*`) operators.',
          'Declare and initialize pointers of different data types.',
          'Access and modify the value of a variable through its pointer.'
        ],
        exampleCode: `#include <stdio.h>

int main() {
  int age = 30;
  int *ptr_age; // Declare a pointer to an integer

  ptr_age = &age; // Store the address of 'age' in ptr_age

  printf("Address of age variable: %p\\n", &age);
  printf("Value stored in ptr_age (address of age): %p\\n", ptr_age);
  printf("Value of age (direct access): %d\\n", age);
  printf("Value pointed to by ptr_age (dereferencing): %d\\n", *ptr_age);

  // Modifying variable 'age' using the pointer
  *ptr_age = 35;
  printf("\\nAfter modification via pointer, age is now: %d\\n", age);
  
  char initial = 'J';
  char *ptr_initial = &initial;
  printf("Initial: %c, Address: %p\\n", *ptr_initial, ptr_initial);

  return 0;
}`,
      },
      {
        id: 'lesson-5-4',
        title: 'Pointers and Arrays',
        content: `In C, array names often behave like pointers. An array name, when used in many contexts, decays into a pointer to its first element. This means \`array_name\` is equivalent to \`&array_name[0]\`.\n- \`array_name[i]\` is equivalent to \`*(array_name + i)\`.\n- Pointer arithmetic allows moving pointers by units of the data type they point to. For example, if \`ptr\` points to \`arr[0]\`, then \`ptr + 1\` points to \`arr[1]\`. \nThis close relationship is fundamental to how C handles arrays and strings.`,
        estimatedTime: '30 mins',
        objectives: [
          'Understand the inherent relationship between arrays and pointers.',
          'Recognize that an array name often decays to a pointer to its first element.',
          'Access array elements using pointer notation (e.g., `*(arr + i)`).',
          'Learn basic pointer arithmetic with arrays (incrementing/decrementing pointers).'
        ],
        exampleCode: `#include <stdio.h>

int main() {
  int numbers[] = {10, 20, 30, 40, 50};
  int *ptr_numbers;

  ptr_numbers = numbers; // Array name 'numbers' decays to a pointer to its 1st element
                         // Equivalent to: ptr_numbers = &numbers[0];

  printf("Using array indexing:\\n");
  for (int i = 0; i < 5; i++) {
    printf("numbers[%d] = %d\\n", i, numbers[i]);
  }

  printf("\\nUsing pointer notation:\\n");
  for (int i = 0; i < 5; i++) {
    // *(ptr_numbers + i) is equivalent to numbers[i]
    printf("*(ptr_numbers + %d) = %d (Address: %p)\\n", i, *(ptr_numbers + i), (ptr_numbers + i));
  }
  
  printf("\\nPointer arithmetic example:\\n");
  printf("Value at ptr_numbers: %d\\n", *ptr_numbers); // 10
  ptr_numbers++; // Move pointer to the next integer element
  printf("Value after ptr_numbers++: %d\\n", *ptr_numbers); // 20

  return 0;
}`,
      },
      {
        id: 'lesson-5-5',
        title: 'Introduction to Strings',
        content: `In C, a string is a sequence of characters terminated by a null character ('\\0'). Strings are essentially arrays of characters. 
**Declaration/Initialization**:
\`char str1[] = "Hello";\` (compiler adds '\\0' automatically)
\`char str2[6] = {'H', 'e', 'l', 'l', 'o', '\\0'};\` (manual null termination)
Standard library \`<string.h>\` provides many functions for string manipulation (e.g., \`strlen\` to get length, \`strcpy\` to copy, \`strcat\` to concatenate, \`strcmp\` to compare).`,
        estimatedTime: '30 mins',
        objectives: [
          'Understand that C strings are null-terminated character arrays.',
          'Learn various ways to declare and initialize strings.',
          'Understand the importance of the null terminator (`\\0`).',
          'Use basic string manipulation functions from `<string.h>` like `strlen`, `strcpy`, `strcat`.'
        ],
        exampleCode: `#include <stdio.h>
#include <string.h> // Required for string functions

int main() {
  char greeting[] = "Hello"; // Null terminator is automatically added
  char name[20]; // Declare a char array to store a name

  printf("%s, C-Mastery!\\n", greeting);
  printf("Length of greeting (strlen): %zu\\n", strlen(greeting));

  printf("\\nEnter your name: ");
  scanf("%19s", name); // Read a string (up to 19 chars + null) to prevent buffer overflow

  // strcpy: copy string
  char welcome_message[50];
  strcpy(welcome_message, "Welcome, ");
  printf("strcpy result: %s\\n", welcome_message);

  // strcat: concatenate string
  strcat(welcome_message, name);
  strcat(welcome_message, "!");
  printf("strcat result: %s\\n", welcome_message);

  // strcmp: compare strings
  char pass1[] = "password123";
  char pass2[] = "password123";
  if (strcmp(pass1, pass2) == 0) {
    printf("Passwords match!\\n");
  } else {
    printf("Passwords do not match.\\n");
  }

  return 0;
}`,
      },
      {
        id: 'lesson-5-6',
        title: 'Pointer Arithmetic in Detail',
        content: `Pointer arithmetic is different from regular arithmetic. When you add an integer \`n\` to a pointer \`ptr\`, the actual memory address is incremented by \`n * sizeof(*ptr)\`, where \`sizeof(*ptr)\` is the size of the data type the pointer points to. This allows pointers to correctly step through elements in an array.\n- **Incrementing/Decrementing**: \`ptr++\` moves to the next element, \`ptr--\` to the previous.\n- **Adding/Subtracting an integer**: \`ptr + n\` points \`n\` elements ahead, \`ptr - n\` points \`n\` elements behind.\n- **Subtracting two pointers (of the same type)**: \`ptr2 - ptr1\` gives the number of elements between them.\n- **Comparing pointers**: Pointers can be compared using \`==\`, \`!=\`, \`<\`, \`>\`, \`<=>=\`. This is typically meaningful when pointers point to elements within the same array.`,
        estimatedTime: '30 mins',
        objectives: [
          'Understand how pointer arithmetic scales by the size of the pointed-to data type.',
          'Practice incrementing, decrementing, adding to, and subtracting from pointers.',
          'Learn how to find the difference between two pointers.',
          'Understand valid pointer comparisons.'
        ],
        exampleCode: `#include <stdio.h>

int main() {
  int arr[] = {10, 20, 30, 40, 50};
  int *ptr1 = arr;      // ptr1 points to arr[0]
  int *ptr2 = &arr[3];  // ptr2 points to arr[3]

  printf("ptr1 points to: %d at address %p\\n", *ptr1, ptr1);
  printf("ptr2 points to: %d at address %p\\n", *ptr2, ptr2);

  // Increment ptr1
  ptr1++; // Now points to arr[1] (20)
  printf("After ptr1++, ptr1 points to: %d at address %p\\n", *ptr1, ptr1);

  // Difference between two pointers
  // (ptr2 - ptr1) will be (address_of_arr[3] - address_of_arr[1]) / sizeof(int)
  // which is (index 3 - index 1) = 2 elements
  printf("Difference between ptr2 and ptr1: %td elements\\n", ptr2 - ptr1); // Use %td for ptrdiff_t

  // Adding an integer to a pointer
  int *ptr3 = arr + 4; // ptr3 points to arr[4] (50)
  printf("arr + 4 points to: %d at address %p\\n", *ptr3, ptr3);

  // Comparison
  if (ptr1 < ptr2) {
    printf("ptr1 is before ptr2 in the array.\\n");
  }

  return 0;
}`,
      },
      {
        id: 'lesson-5-7',
        title: 'Dynamic Memory Allocation',
        content: `Dynamic memory allocation allows programs to request memory from the operating system at runtime. This is essential when the exact memory requirements are not known at compile time.\nKey functions (from \`<stdlib.h>\`):\n- **\`malloc(size_t size)\`**: Allocates a block of memory of \`size\` bytes. Returns a \`void*\` pointer to the allocated memory, or \`NULL\` if allocation fails. The memory is not initialized.\n- **\`calloc(size_t num, size_t size)\`**: Allocates memory for an array of \`num\` elements, each of \`size\` bytes. Returns a \`void*\` pointer, or \`NULL\` on failure. The allocated memory is initialized to zero.\n- **\`realloc(void *ptr, size_t new_size)\`**: Resizes a previously allocated memory block pointed to by \`ptr\` to \`new_size\`. Returns a \`void*\` pointer to the (potentially new) memory block, or \`NULL\` on failure. If \`new_size\` is 0, it's like \`free(ptr)\`.\n- **\`free(void *ptr)\`**: Deallocates a memory block previously allocated by \`malloc\`, \`calloc\`, or \`realloc\`. It's crucial to free memory when it's no longer needed to prevent memory leaks. Always check for \`NULL\` return from allocation functions.`,
        estimatedTime: '40 mins',
        objectives: [
          'Understand the need for dynamic memory allocation.',
          'Learn to use `malloc`, `calloc`, `realloc`, and `free`.',
          'Practice checking for allocation failures (NULL pointer).',
          'Understand the importance of freeing dynamically allocated memory to prevent leaks.'
        ],
        exampleCode: `#include <stdio.h>
#include <stdlib.h> // For malloc, calloc, realloc, free

int main() {
  int n = 5;
  int *arr_malloc;
  int *arr_calloc;

  // Using malloc
  arr_malloc = (int *)malloc(n * sizeof(int)); // Allocate memory for n integers
  if (arr_malloc == NULL) {
    printf("malloc failed to allocate memory!\\n");
    return 1; // Indicate an error
  }
  printf("Memory allocated using malloc.\\n");
  for (int i = 0; i < n; i++) {
    arr_malloc[i] = i + 1; // Assign values
    printf("%d ", arr_malloc[i]);
  }
  printf("\\n");

  // Using calloc
  arr_calloc = (int *)calloc(n, sizeof(int)); // Allocate memory for n integers, initialized to 0
  if (arr_calloc == NULL) {
    printf("calloc failed to allocate memory!\\n");
    free(arr_malloc); // Free previously allocated memory
    return 1;
  }
  printf("Memory allocated using calloc (initialized to 0):\\n");
  for (int i = 0; i < n; i++) {
    printf("%d ", arr_calloc[i]); // Should print 0s
  }
  printf("\\n");
  
  // Using realloc to increase size
  int new_n = 10;
  int *arr_realloc = (int *)realloc(arr_malloc, new_n * sizeof(int));
  if (arr_realloc == NULL) {
    printf("realloc failed!\\n");
    // arr_malloc is still valid if realloc fails this way
    free(arr_malloc);
    free(arr_calloc);
    return 1;
  }
  arr_malloc = arr_realloc; // Update pointer if realloc moved the block
  printf("Memory reallocated to size %d using realloc.\\n", new_n);
  for(int i = n; i < new_n; i++) {
      arr_malloc[i] = i * 10; // Initialize new part
  }
  for(int i = 0; i < new_n; i++) {
      printf("%d ", arr_malloc[i]);
  }
  printf("\\n");


  // Always free dynamically allocated memory
  free(arr_malloc);
  free(arr_calloc);
  printf("Memory freed.\\n");

  return 0;
}`,
      },
      {
        id: 'lesson-5-8',
        title: 'Advanced String Manipulation',
        content: `The \`<string.h>\` library offers more functions for robust string handling:\n- **\`strncpy(dest, src, n)\`**: Copies at most \`n\` characters from \`src\` to \`dest\`. If \`src\` has fewer than \`n\` characters, \`dest\` is padded with null characters. If \`src\` has \`n\` or more characters, \`dest\` might not be null-terminated if \`n\` characters from \`src\` are copied without encountering a null terminator within those \`n\` chars. Always ensure null termination manually if needed.\n- **\`strncat(dest, src, n)\`**: Appends at most \`n\` characters from \`src\` to \`dest\`, plus a terminating null character. \`dest\` must have enough space.\n- **\`strstr(haystack, needle)\`**: Finds the first occurrence of the substring \`needle\` within the string \`haystack\`. Returns a pointer to the beginning of the found substring, or \`NULL\` if not found.\n- **\`strtok(str, delim)\`**: Breaks string \`str\` into a series of tokens using the delimiter \`delim\`. On the first call, \`strtok\` expects \`str\` as its first argument. Subsequent calls to get more tokens from the same string should pass \`NULL\` as the first argument. \`strtok\` modifies the original string by inserting null characters.`,
        estimatedTime: '35 mins',
        objectives: [
          'Learn to use `strncpy` for safer string copying.',
          'Understand `strncat` for safer string concatenation.',
          'Use `strstr` to find substrings.',
          'Learn how `strtok` can be used to tokenize strings.',
          'Be aware of the modifying nature of `strtok` and safety concerns with `strncpy`.'
        ],
        exampleCode: `#include <stdio.h>
#include <string.h>

int main() {
  char src[] = "This is a source string.";
  char dest_strncpy[20];
  char dest_strncat[50] = "Initial part. ";

  // strncpy: Copy at most 10 chars from src.
  // Ensure null termination if src length >= 10.
  strncpy(dest_strncpy, src, 10);
  if (10 < sizeof(dest_strncpy)) {
      dest_strncpy[10] = '\\0'; // Manual null termination if necessary
  } else {
      dest_strncpy[sizeof(dest_strncpy) - 1] = '\\0'; // Ensure buffer isn't overflowed
  }
  printf("strncpy (first 10 chars of src): '%s'\\n", dest_strncpy);

  // strncat: Append at most 15 chars from src to dest_strncat
  strncat(dest_strncat, src, 15);
  printf("strncat (appended 15 chars of src): '%s'\\n", dest_strncat);

  // strstr: Find a substring
  char haystack[] = "The quick brown fox jumps over the lazy dog.";
  char *found = strstr(haystack, "brown fox");
  if (found) {
    printf("strstr found: '%s' at address %p\\n", found, found);
    printf("Original haystack starts at address %p\\n", haystack);
    printf("Offset from start: %ld\\n", found - haystack);
  } else {
    printf("strstr: 'brown fox' not found.\\n");
  }

  // strtok: Tokenize a string
  // strtok modifies the string, so use a copy if original is needed later
  char sentence[] = "C,is,a,powerful,language";
  char sentence_copy[50];
  strcpy(sentence_copy, sentence); // Make a copy for strtok

  printf("\\nTokenizing '%s' with delimiter ',':\\n", sentence);
  char *token = strtok(sentence_copy, ",");
  while (token != NULL) {
    printf("Token: %s\\n", token);
    token = strtok(NULL, ","); // Subsequent calls use NULL
  }

  return 0;
}`,
      },
    ]
  },
];

export const exams: Exam[] = [
  {
    id: 'exam-level-1',
    levelId: 'level-1',
    title: 'Exam: Introduction to C',
    durationMinutes: 15,
    passPercentage: 70,
    questions: [
      {
        id: 'q1-1',
        questionText: 'Which of the following is a fundamental characteristic of the C programming language?',
        options: [
          { id: 'opt1', text: 'Object-oriented' },
          { id: 'opt2', text: 'Procedural' },
          { id: 'opt3', text: 'Functional' },
          { id: 'opt4', text: 'Interpreted' },
        ],
        correctOptionId: 'opt2',
        explanation: 'C is primarily a procedural language, focusing on procedures or routines.',
      },
      {
        id: 'q1-2',
        questionText: 'What is the correct way to declare an integer variable named "count" and initialize it to 0 in C?',
        options: [
          { id: 'opt1', text: 'variable count = 0;' },
          { id: 'opt2', text: 'int count = 0;' },
          { id: 'opt3', text: 'count : integer = 0;' },
          { id: 'opt4', text: 'integer count = 0;' },
        ],
        correctOptionId: 'opt2',
        explanation: 'In C, you declare an integer variable using the `int` keyword followed by the variable name and an optional initialization.',
      },
      {
        id: 'q1-3',
        questionText: 'Which header file is typically included for standard input/output operations like printf()?',
        options: [
          { id: 'opt1', text: '<stdlib.h>' },
          { id: 'opt2', text: '<math.h>' },
          { id: 'opt3', text: '<stdio.h>' },
          { id: 'opt4', text: '<string.h>' },
        ],
        correctOptionId: 'opt3',
        explanation: '<stdio.h> stands for Standard Input/Output header file.',
      },
       {
        id: 'q1-4',
        questionText: 'What is the purpose of the `return 0;` statement at the end of the `main()` function?',
        options: [
          { id: 'opt1', text: 'To indicate the program has an error.' },
          { id: 'opt2', text: 'To return the value 0 to the operating system, indicating successful execution.' },
          { id: 'opt3', text: 'To stop the compiler from processing further.' },
          { id: 'opt4', text: 'To print the number 0 to the console.' },
        ],
        correctOptionId: 'opt2',
        explanation: '`return 0;` in `main()` signals to the operating system that the program terminated successfully.',
      },
      {
        id: 'q1-5',
        questionText: 'Which symbol is used for single-line comments in C?',
        options: [
          { id: 'opt1', text: '#' },
          { id: 'opt2', text: '/* */' },
          { id: 'opt3', text: '//' },
          { id: 'opt4', text: '<!-- -->' },
        ],
        correctOptionId: 'opt3',
        explanation: '// is used for single-line comments. /* */ is used for multi-line comments.',
      },
    ],
  },
  {
    id: 'exam-level-2',
    levelId: 'level-2',
    title: 'Exam: Operators and Expressions',
    durationMinutes: 20,
    passPercentage: 70,
    questions: [
      {
        id: 'q2-1',
        questionText: 'What is the result of the expression 7 % 3 in C?',
        options: [
          { id: 'opt1', text: '2' },
          { id: 'opt2', text: '1' },
          { id: 'opt3', text: '2.33' },
          { id: 'opt4', text: '0' },
        ],
        correctOptionId: 'opt2',
        explanation: 'The modulus operator (%) gives the remainder of a division. 7 divided by 3 is 2 with a remainder of 1.',
      },
       {
        id: 'q2-2',
        questionText: 'Which operator is used for logical AND in C?',
        options: [
          { id: 'opt1', text: '&' },
          { id: 'opt2', text: 'AND' },
          { id: 'opt3', text: '&&' },
          { id: 'opt4', text: '||' },
        ],
        correctOptionId: 'opt3',
        explanation: '&& is the logical AND operator. & is the bitwise AND operator.',
      },
      {
        id: 'q2-3',
        questionText: 'If `int x = 5; int y = x++;` what are the values of x and y after these statements?',
        options: [
          { id: 'opt1', text: 'x is 6, y is 6' },
          { id: 'opt2', text: 'x is 5, y is 5' },
          { id: 'opt3', text: 'x is 6, y is 5' },
          { id: 'opt4', text: 'x is 5, y is 6' },
        ],
        correctOptionId: 'opt3',
        explanation: 'In postfix increment (x++), the original value of x is assigned to y first, then x is incremented.',
      },
      {
        id: 'q2-4',
        questionText: 'What is the equivalent of `a = a * 5;` using a shorthand assignment operator?',
        options: [
          { id: 'opt1', text: 'a *= 5;' },
          { id: 'opt2', text: 'a =* 5;' },
          { id: 'opt3', text: 'a **= 5;' },
          { id: 'opt4', text: 'a = 5*;' },
        ],
        correctOptionId: 'opt1',
        explanation: '`a *= 5;` is the shorthand for `a = a * 5;`.',
      },
       {
        id: 'q2-5',
        questionText: 'What does `(5 << 1)` evaluate to in C?',
        options: [
          { id: 'opt1', text: '5' },
          { id: 'opt2', text: '10' },
          { id: 'opt3', text: '2.5' },
          { id: 'opt4', text: '2' },
        ],
        correctOptionId: 'opt2',
        explanation: 'The left shift operator `<<` shifts the bits of 5 (binary 0101) one position to the left, resulting in 1010 (binary), which is 10 in decimal.',
      },
    ],
  },
  {
    id: 'exam-level-3',
    levelId: 'level-3',
    title: 'Exam: Control Flow',
    durationMinutes: 25,
    passPercentage: 70,
    questions: [
      {
        id: 'q3-1',
        questionText: 'Which keyword is used to define the default case in a switch statement?',
        options: [
          { id: 'opt1', text: 'otherwise' },
          { id: 'opt2', text: 'default' },
          { id: 'opt3', text: 'else' },
          { id: 'opt4', text: 'fallback' },
        ],
        correctOptionId: 'opt2',
        explanation: 'The `default` keyword is used to specify the block of code to be executed if no case matches in a switch statement.',
      },
      {
        id: 'q3-2',
        questionText: 'What does the `continue` statement do within a loop?',
        options: [
          { id: 'opt1', text: 'Exits the loop immediately.' },
          { id: 'opt2', text: 'Skips the rest of the current iteration and proceeds to the next iteration.' },
          { id: 'opt3', text: 'Pauses the loop execution.' },
          { id: 'opt4', text: 'Restarts the loop from the beginning.' },
        ],
        correctOptionId: 'opt2',
        explanation: 'The `continue` statement skips the remaining code in the current loop iteration and begins the next iteration.',
      },
      {
        id: 'q3-3',
        questionText: 'In a `for` loop `for(int i=0; i<5; i++)`, how many times will the loop body execute?',
        options: [
          { id: 'opt1', text: '4 times' },
          { id: 'opt2', text: '5 times' },
          { id: 'opt3', text: '6 times' },
          { id: 'opt4', text: '0 times' },
        ],
        correctOptionId: 'opt2',
        explanation: 'The loop runs for i = 0, 1, 2, 3, 4. When i becomes 5, the condition i < 5 is false, and the loop terminates. So, it executes 5 times.',
      },
       {
        id: 'q3-4',
        questionText: 'Which loop is guaranteed to execute its body at least once?',
        options: [
          { id: 'opt1', text: 'for loop' },
          { id: 'opt2', text: 'while loop' },
          { id: 'opt3', text: 'do-while loop' },
          { id: 'opt4', text: 'All loops execute at least once' },
        ],
        correctOptionId: 'opt3',
        explanation: 'A do-while loop checks its condition after executing the loop body, so the body always runs at least once.',
      }
    ],
  },
  {
    id: 'exam-level-4',
    levelId: 'level-4',
    title: 'Exam: Functions in C',
    durationMinutes: 30,
    passPercentage: 70,
    questions: [
      {
        id: 'q4-1',
        questionText: 'What is the primary purpose of a function prototype in C?',
        options: [
          { id: 'opt1', text: 'To define the function\'s logic.' },
          { id: 'opt2', text: 'To declare the function to the compiler before it is defined or called.' },
          { id: 'opt3', text: 'To execute the function.' },
          { id: 'opt4', text: 'To specify the function\'s memory address.' },
        ],
        correctOptionId: 'opt2',
        explanation: 'A function prototype tells the compiler about the function\'s name, return type, and parameters, allowing it to be called before its full definition is encountered.',
      },
      {
        id: 'q4-2',
        questionText: 'If a function is declared as `void doSomething(int x);`, what does `void` signify?',
        options: [
          { id: 'opt1', text: 'The function can accept any type of argument.' },
          { id: 'opt2', text: 'The function does not return any value.' },
          { id: 'opt3', text: 'The function can only be called once.' },
          { id: 'opt4', text: 'The function is empty.' },
        ],
        correctOptionId: 'opt2',
        explanation: '`void` as a return type means the function does not return a value.',
      },
      {
        id: 'q4-3',
        questionText: 'What is recursion?',
        options: [
          { id: 'opt1', text: 'A function calling another different function.' },
          { id: 'opt2', text: 'A loop that never ends.' },
          { id: 'opt3', text: 'A function calling itself.' },
          { id: 'opt4', text: 'Using only global variables.' },
        ],
        correctOptionId: 'opt3',
        explanation: 'Recursion is a technique where a function calls itself to solve a problem.',
      },
      {
        id: 'q4-4',
        questionText: 'What is true about `static` local variables in C functions?',
        options: [
          { id: 'opt1', text: 'They are re-initialized every time the function is called.' },
          { id: 'opt2', text: 'They can be accessed from any function in the program.' },
          { id: 'opt3', text: 'They retain their value between function calls and are initialized only once.' },
          { id: 'opt4', text: 'Their scope is global.' },
        ],
        correctOptionId: 'opt3',
        explanation: 'Static local variables are initialized once and retain their value across multiple calls to the same function. Their scope remains local to the function.',
      },
      {
        id: 'q4-5',
        questionText: 'Which header file would you typically include to use the `sqrt()` function?',
        options: [
          { id: 'opt1', text: '<stdio.h>' },
          { id: 'opt2', text: '<stdlib.h>' },
          { id: 'opt3', text: '<math.h>' },
          { id: 'opt4', text: '<string.h>' },
        ],
        correctOptionId: 'opt3',
        explanation: 'The `sqrt()` (square root) function and other mathematical functions are declared in the `<math.h>` header file.',
      },
    ],
  },
];

export const codeExamples: CodeExample[] = [
  {
    id: 'ex-1',
    levelId: 'level-1',
    title: 'Basic Input/Output',
    description: 'This example demonstrates how to take input from the user and display output.',
    code: `#include <stdio.h>

int main() {
  int number;
  printf("Enter an integer: ");
  scanf("%d", &number); // Read integer input
  printf("You entered: %d\\n", number);
  return 0;
}`,
  },
  {
    id: 'ex-2',
    levelId: 'level-2',
    title: 'Simple Calculator (Arithmetic Operators)',
    description: 'A basic calculator performing addition, subtraction, multiplication, and division.',
    code: `#include <stdio.h>

int main() {
  char op;
  double first, second;
  printf("Enter an operator (+, -, *, /): ");
  scanf(" %c", &op); // Note the space before %c to consume newline
  printf("Enter two operands: ");
  scanf("%lf %lf", &first, &second);

  switch (op) {
    case '+':
      printf("%.1lf + %.1lf = %.1lf\\n", first, second, first + second);
      break;
    case '-':
      printf("%.1lf - %.1lf = %.1lf\\n", first, second, first - second);
      break;
    case '*':
      printf("%.1lf * %.1lf = %.1lf\\n", first, second, first * second);
      break;
    case '/':
      if (second != 0.0)
        printf("%.1lf / %.1lf = %.1lf\\n", first, second, first / second);
      else
        printf("Error! Division by zero.\\n");
      break;
    default:
      printf("Error! Operator is not correct\\n");
  }
  return 0;
}`,
  },
    {
    id: 'ex-3',
    levelId: 'level-3',
    title: 'Factorial of a Number',
    description: 'Calculates the factorial of a non-negative integer using a for loop.',
    code: `#include <stdio.h>

int main() {
  int n;
  unsigned long long factorial = 1; // Use unsigned long long for larger factorials

  printf("Enter an integer: ");
  scanf("%d", &n);

  if (n < 0)
    printf("Error! Factorial of a negative number doesn't exist.\\n");
  else {
    for (int i = 1; i <= n; ++i) {
      factorial *= i;
    }
    printf("Factorial of %d = %llu\\n", n, factorial);
  }
  return 0;
}`,
  },
  {
    id: 'ex-4',
    levelId: 'level-4',
    title: 'Area of a Rectangle Function',
    description: 'Demonstrates a function that takes parameters and returns a value.',
    code: `#include <stdio.h>

// Function to calculate area of a rectangle
int calculateRectangleArea(int length, int width) {
  return length * width;
}

int main() {
  int l = 10;
  int w = 5;
  int area = calculateRectangleArea(l, w);
  printf("Length: %d, Width: %d\\n", l, w);
  printf("Area of the rectangle: %d\\n", area);

  int area2 = calculateRectangleArea(7, 3);
  printf("Area of another rectangle (7x3): %d\\n", area2);
  
  return 0;
}`,
  },
  {
    id: 'ex-5',
    levelId: 'level-4',
    title: 'Recursive Factorial Function',
    description: 'Calculates factorial using a recursive function.',
    code: `#include <stdio.h>

unsigned long long factorial(int n) {
  if (n == 0 || n == 1) { // Base case
    return 1;
  } else { // Recursive step
    return n * factorial(n - 1);
  }
}

int main() {
  int num = 5;
  printf("Factorial of %d = %llu\\n", num, factorial(num));
  return 0;
}`,
  },
  {
    id: 'ex-6',
    levelId: 'level-5',
    title: 'Sum of Array Elements using Pointers',
    description: 'Demonstrates using pointers to iterate an array and calculate the sum of its elements.',
    code: `#include <stdio.h>

int main() {
  int arr[] = {10, 20, 30, 40, 50};
  int size = sizeof(arr) / sizeof(arr[0]);
  int sum = 0;
  int *ptr = arr; // Pointer to the first element of arr

  printf("Array elements: ");
  for (int i = 0; i < size; i++) {
    printf("%d ", *(ptr + i)); // Access element using pointer
    sum += *(ptr + i);       // Add element to sum using pointer
  }
  printf("\\n");
  printf("Sum of array elements: %d\\n", sum);

  return 0;
}`,
  },
];

export const getLevelById = (id: string) => levels.find(level => level.id === id);
export const getLessonById = (levelId: string, lessonId: string) => {
  const level = getLevelById(levelId);
  return level?.lessons.find(lesson => lesson.id === lessonId);
};
export const getExamByLevelId = (levelId: string) => exams.find(exam => exam.levelId === levelId);
export const getExamplesByLevelId = (levelId: string) => codeExamples.filter(ex => ex.levelId === levelId);

// Default user progress (can be replaced with actual user data management)
export const defaultUserProgress: UserProgress = {
  completedLessons: {},
  completedExams: [],
  currentLevel: 'level-1',
};




