
import type { Level, Exam, CodeExample, UserProgress } from '@/lib/types';
import { Variable, Sigma, Workflow, Puzzle, BadgeCheck, BookOpen } from 'lucide-react';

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
  } while (k <=3 && k > 5 ); // Condition is false, but body executes once
  printf("\\n");

  return 0;
}`,
      },
    ],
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

    