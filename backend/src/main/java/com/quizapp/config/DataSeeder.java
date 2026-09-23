package com.quizapp.config;

import com.quizapp.model.Question;
import com.quizapp.model.QuizAttempt;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizAttemptRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;

    public DataSeeder(QuestionRepository questionRepository, QuizAttemptRepository attemptRepository) {
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
    }

    @Override
    public void run(String... args) {
        if (questionRepository.count() == 0) {
            seedQuestions();
        }
        if (attemptRepository.count() == 0) {
            seedSampleAttempts();
        }
    }

    private void seedQuestions() {
        List<Question> questions = Arrays.asList(
                // --- Original Console App Questions (DSA & Java) ---
                new Question(
                        "Which data structure uses FIFO (First In First Out) principle?",
                        "Stack", "Queue", "Tree", "Graph",
                        "Queue",
                        "Data Structures", "Easy",
                        "A Queue operates on the First In, First Out (FIFO) principle, where elements are inserted at the rear and removed from the front."
                ),
                new Question(
                        "Which sorting algorithm has the best average time complexity?",
                        "Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort",
                        "Merge Sort",
                        "Data Structures", "Medium",
                        "Merge Sort operates on O(n log n) in all cases (worst, average, best), outperforming quadratic O(n^2) sorts like Bubble, Selection, and Insertion sort."
                ),
                new Question(
                        "Which keyword is used to inherit a class in Java?",
                        "this", "super", "extends", "implements",
                        "extends",
                        "Java Core", "Easy",
                        "The 'extends' keyword is used in Java when a child class inherits from a parent superclass. 'implements' is used for interfaces."
                ),
                new Question(
                        "Which data structure is used for recursion internally?",
                        "Queue", "Array", "Stack", "Linked List",
                        "Stack",
                        "Data Structures", "Easy",
                        "The runtime call stack uses a Stack (LIFO) structure to preserve function activation frames and local variables during recursive calls."
                ),
                new Question(
                        "Which traversal method uses a queue internally?",
                        "DFS", "Inorder", "Postorder", "BFS",
                        "BFS",
                        "Data Structures", "Medium",
                        "Breadth-First Search (BFS) traverses layer by layer using a Queue to keep track of discovered vertices."
                ),

                // --- Java Core ---
                new Question(
                        "What is the parent class of all classes in Java?",
                        "java.lang.Class", "java.lang.Object", "java.lang.System", "java.lang.Base",
                        "java.lang.Object",
                        "Java Core", "Easy",
                        "In Java, every class implicitly inherits from java.lang.Object as its ultimate root ancestor."
                ),
                new Question(
                        "Why are String objects immutable in Java?",
                        "For security, synchronization, and String Pool caching", "Because primitive types cannot be modified", "To allow multiple inheritance", "To avoid garbage collection",
                        "For security, synchronization, and String Pool caching",
                        "Java Core", "Medium",
                        "Immutability enables String Pool caching, thread safety without locking, and security when passing sensitive parameters like network URLs or passwords."
                ),
                new Question(
                        "In Java 8+, what does the 'default' method keyword in an interface allow?",
                        "Package-private visibility", "Method implementation with a default body", "Static memory allocation", "Private field declaration",
                        "Method implementation with a default body",
                        "Java Core", "Medium",
                        "Default methods allow interfaces to declare method implementations without breaking backward compatibility for existing implementing classes."
                ),
                new Question(
                        "Which feature introduced in Java 21 enables lightweight, high-throughput concurrency?",
                        "Virtual Threads (Project Loom)", "Async/Await", "Coroutines", "Green Processes",
                        "Virtual Threads (Project Loom)",
                        "Java Core", "Medium",
                        "Java 21 LTS officially introduced Virtual Threads, drastically reducing the overhead of high-throughput concurrent I/O applications."
                ),
                new Question(
                        "What is the average time complexity of get() in Java's HashMap?",
                        "O(n)", "O(log n)", "O(1)", "O(n log n)",
                        "O(1)",
                        "Java Core", "Easy",
                        "HashMap achieves O(1) amortized lookup through hash bucket hashing, degrading to O(log n) in Java 8+ if collisions trigger treeification."
                ),

                // --- Data Structures & Algorithms ---
                new Question(
                        "What is the worst-case time complexity of QuickSort?",
                        "O(n)", "O(n log n)", "O(n^2)", "O(2^n)",
                        "O(n^2)",
                        "Data Structures", "Medium",
                        "QuickSort degrades to O(n^2) when poor pivots are chosen (e.g., already sorted array with naive first/last element pivot)."
                ),
                new Question(
                        "Which algorithm is used to find the shortest path in a weighted graph with non-negative edges?",
                        "Bellman-Ford", "Dijkstra's Algorithm", "Floyd-Warshall", "Kruskal's Algorithm",
                        "Dijkstra's Algorithm",
                        "Data Structures", "Medium",
                        "Dijkstra's algorithm uses a priority queue / min-heap to determine single-source shortest paths in O((V + E) log V) time."
                ),
                new Question(
                        "What data structure is optimal for implementing an LRU (Least Recently Used) Cache?",
                        "Binary Search Tree", "HashMap + Doubly Linked List", "Queue + Stack", "Priority Queue",
                        "HashMap + Doubly Linked List",
                        "Data Structures", "Hard",
                        "A HashMap provides O(1) key lookups while a Doubly Linked List provides O(1) node relocation and eviction."
                ),
                new Question(
                        "Which cycle detection algorithm uses two pointers moving at different speeds?",
                        "Floyd's Tortoise and Hare", "Tarjan's Algorithm", "Kosaraju's Algorithm", "Kadane's Algorithm",
                        "Floyd's Tortoise and Hare",
                        "Data Structures", "Medium",
                        "Floyd's cycle-finding algorithm detects loops in linked lists using a slow pointer (1 step) and fast pointer (2 steps)."
                ),

                // --- Web Development & REST APIs ---
                new Question(
                        "Which HTTP method is considered idempotent and used for full resource updates?",
                        "POST", "PUT", "PATCH", "CONNECT",
                        "PUT",
                        "Web Development", "Medium",
                        "PUT replaces the entire resource and is idempotent, meaning multiple identical requests result in the same state."
                ),
                new Question(
                        "What HTTP status code represents 'Unauthorized' (authentication required)?",
                        "400", "401", "403", "404",
                        "401",
                        "Web Development", "Easy",
                        "HTTP 401 indicates that authentication credentials are required or failed. 403 indicates Forbidden (authenticated but lacking permissions)."
                ),
                new Question(
                        "What are the three parts of a JSON Web Token (JWT)?",
                        "Prefix, Payload, Postfix", "Header, Payload, Signature", "Metadata, Body, Hash", "Origin, Token, Key",
                        "Header, Payload, Signature",
                        "Web Development", "Easy",
                        "A JWT consists of Header (algorithm & token type), Payload (claims & data), and Cryptographic Signature, separated by dots."
                ),
                new Question(
                        "Which HTTP header is sent by browsers for CORS preflight requests?",
                        "OPTIONS", "HEAD", "TRACE", "FETCH",
                        "OPTIONS",
                        "Web Development", "Medium",
                        "Browsers issue an HTTP OPTIONS preflight request before complex cross-origin requests to verify permissions with the server."
                ),
                new Question(
                        "In React, what hook is used to handle side-effects such as data fetching?",
                        "useState", "useEffect", "useCallback", "useMemo",
                        "useEffect",
                        "Web Development", "Easy",
                        "useEffect runs side-effects such as subscriptions, DOM mutations, and API network requests in functional React components."
                ),

                // --- Databases & SQL ---
                new Question(
                        "In ACID database properties, what does the 'I' stand for?",
                        "Integrity", "Isolation", "Immutability", "Indexing",
                        "Isolation",
                        "Databases & SQL", "Easy",
                        "ACID stands for Atomicity, Consistency, Isolation, and Durability. Isolation ensures concurrent transactions do not interfere."
                ),
                new Question(
                        "What index structure is most commonly used by relational databases for range queries?",
                        "Hash Index", "B-Tree / B+ Tree", "Skip List", "Bloom Filter",
                        "B-Tree / B+ Tree",
                        "Databases & SQL", "Medium",
                        "B+ Trees maintain balanced logarithmic depth and have ordered leaf nodes connected via pointers, making range scans extremely efficient."
                ),
                new Question(
                        "What is the 'N+1 query problem' in ORM frameworks like Hibernate?",
                        "Fetching 1 parent record causes N additional queries to load associated children", "A database connection timeout", "A circular foreign key deadlock", "An indexing anomaly",
                        "Fetching 1 parent record causes N additional queries to load associated children",
                        "Databases & SQL", "Medium",
                        "It occurs when an ORM issues 1 query for a parent entity and subsequently runs N individual SELECT queries for related collections instead of a JOIN fetch."
                ),
                new Question(
                        "Which SQL clause is used to filter records AFTER an aggregation with GROUP BY?",
                        "WHERE", "HAVING", "LIMIT", "FILTER",
                        "HAVING",
                        "Databases & SQL", "Easy",
                        "WHERE filters rows before aggregation, while HAVING filters the aggregated summary groups created by GROUP BY."
                ),

                // --- DevOps & Cloud ---
                new Question(
                        "What is the smallest deployable computing unit in Kubernetes?",
                        "Container", "Pod", "Service", "ReplicaSet",
                        "Pod",
                        "DevOps & Cloud", "Medium",
                        "A Pod is the basic execution unit in Kubernetes, encapsulating one or more tightly coupled containers sharing networking and storage."
                ),
                new Question(
                        "How do Docker containers differ from traditional Virtual Machines (VMs)?",
                        "Containers run separate guest OS kernels", "Containers share the host OS kernel and are lightweight", "VMs do not use hypervisors", "Containers are only for Linux",
                        "Containers share the host OS kernel and are lightweight",
                        "DevOps & Cloud", "Easy",
                        "Containers share the host operating system kernel and isolate processes using cgroups and namespaces, unlike VMs which run full guest OS instances."
                ),
                new Question(
                        "In Git, what does 'git rebase' do compared to 'git merge'?",
                        "Reapplies commits on top of another base tip for linear history", "Creates an explicit merge commit", "Deletes untracked files", "Pushes branches to origin",
                        "Reapplies commits on top of another base tip for linear history",
                        "DevOps & Cloud", "Medium",
                        "Rebase rewrites project history by moving your feature commits onto the tip of the upstream branch, producing a clean, linear git history."
                )
        );

        questionRepository.saveAll(questions);
    }

    private void seedSampleAttempts() {
        attemptRepository.saveAll(Arrays.asList(
                new QuizAttempt("Alex Chen", 5, 5, 100.0, 32, "Data Structures", LocalDateTime.now().minusHours(3)),
                new QuizAttempt("Maria Garcia", 5, 5, 100.0, 41, "Java Core", LocalDateTime.now().minusHours(5)),
                new QuizAttempt("Devon Vance", 4, 5, 80.0, 38, "Web Development", LocalDateTime.now().minusHours(8)),
                new QuizAttempt("Sarah Lin", 4, 5, 80.0, 45, "Databases & SQL", LocalDateTime.now().minusDays(1))
        ));
    }
}
