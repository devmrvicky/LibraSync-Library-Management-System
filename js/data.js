// ===== SAMPLE DATA =====

let books = [
  { id: 1, isbn: "978-0-13-110362-7", title: "The C Programming Language", author: "Dennis Ritchie", category: "Technology", publisher: "Prentice Hall", year: 2012, copies: 5, available: 3 },
  { id: 2, isbn: "978-0-20-160044-8", title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Technology", publisher: "Addison-Wesley", year: 2020, copies: 4, available: 2 },
  { id: 3, isbn: "978-0-06-112008-4", title: "To Kill a Mockingbird", author: "Harper Lee", category: "Literature", publisher: "HarperCollins", year: 2010, copies: 6, available: 5 },
  { id: 4, isbn: "978-0-14-028329-7", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", publisher: "Penguin", year: 2018, copies: 3, available: 1 },
  { id: 5, isbn: "978-0-74-320424-8", title: "Sapiens", author: "Yuval Noah Harari", category: "History", publisher: "Harper", year: 2015, copies: 4, available: 4 },
  { id: 6, isbn: "978-0-52-165919-0", title: "Introduction to Algorithms", author: "Thomas H. Cormen", category: "Mathematics", publisher: "MIT Press", year: 2022, copies: 5, available: 3 },
  { id: 7, isbn: "978-0-13-468599-1", title: "Clean Code", author: "Robert C. Martin", category: "Technology", publisher: "Prentice Hall", year: 2019, copies: 4, available: 2 },
  { id: 8, isbn: "978-0-32-212521-7", title: "Design Patterns", author: "Erich Gamma", category: "Technology", publisher: "Addison-Wesley", year: 2011, copies: 3, available: 3 },
  { id: 9, isbn: "978-0-74-327381-7", title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", category: "Literature", publisher: "Bloomsbury", year: 2014, copies: 7, available: 6 },
  { id: 10, isbn: "978-0-38-549737-0", title: "Thinking Fast and Slow", author: "Daniel Kahneman", category: "Science", publisher: "Farrar Straus", year: 2016, copies: 3, available: 2 },
  { id: 11, isbn: "978-0-59-651798-1", title: "JavaScript: The Good Parts", author: "Douglas Crockford", category: "Technology", publisher: "O'Reilly", year: 2017, copies: 4, available: 2 },
  { id: 12, isbn: "978-0-13-235088-4", title: "The Art of War", author: "Sun Tzu", category: "History", publisher: "Prentice Hall", year: 2008, copies: 5, available: 5 },
];

let members = [
  { id: 1, memberId: "MEM001", name: "Rahul Sharma", email: "rahul@email.com", phone: "9876543210", type: "Student", address: "Delhi", booksIssued: 2, fineDue: 0, joinDate: "2024-01-15" },
  { id: 2, memberId: "MEM002", name: "Priya Singh", email: "priya@email.com", phone: "9876543211", type: "Faculty", address: "Mumbai", booksIssued: 1, fineDue: 0, joinDate: "2024-02-20" },
  { id: 3, memberId: "MEM003", name: "Amit Kumar", email: "amit@email.com", phone: "9876543212", type: "Student", address: "Pune", booksIssued: 0, fineDue: 25, joinDate: "2024-01-10" },
  { id: 4, memberId: "MEM004", name: "Sneha Patel", email: "sneha@email.com", phone: "9876543213", type: "Staff", address: "Chennai", booksIssued: 3, fineDue: 0, joinDate: "2024-03-05" },
  { id: 5, memberId: "MEM005", name: "Vikram Rao", email: "vikram@email.com", phone: "9876543214", type: "Student", address: "Bangalore", booksIssued: 1, fineDue: 45, joinDate: "2024-01-22" },
  { id: 6, memberId: "MEM006", name: "Anita Joshi", email: "anita@email.com", phone: "9876543215", type: "Public", address: "Hyderabad", booksIssued: 0, fineDue: 0, joinDate: "2024-04-12" },
  { id: 7, memberId: "MEM007", name: "Rajesh Gupta", email: "rajesh@email.com", phone: "9876543216", type: "Student", address: "Kolkata", booksIssued: 2, fineDue: 0, joinDate: "2024-02-28" },
];

let issues = [
  { id: 1, issueId: "ISS001", bookId: 1, memberId: 1, bookTitle: "The C Programming Language", memberName: "Rahul Sharma", issueDate: "2025-04-20", dueDate: "2025-05-04", returnDate: null, status: "issued", fine: 0 },
  { id: 2, issueId: "ISS002", bookId: 2, memberId: 2, bookTitle: "The Pragmatic Programmer", memberName: "Priya Singh", issueDate: "2025-04-25", dueDate: "2025-05-09", returnDate: null, status: "issued", fine: 0 },
  { id: 3, issueId: "ISS003", bookId: 3, memberId: 3, bookTitle: "To Kill a Mockingbird", memberName: "Amit Kumar", issueDate: "2025-04-01", dueDate: "2025-04-15", returnDate: "2025-04-20", status: "returned", fine: 25 },
  { id: 4, issueId: "ISS004", bookId: 4, memberId: 5, bookTitle: "A Brief History of Time", memberName: "Vikram Rao", issueDate: "2025-04-01", dueDate: "2025-04-15", returnDate: null, status: "overdue", fine: 45 },
  { id: 5, issueId: "ISS005", bookId: 5, memberId: 4, bookTitle: "Sapiens", memberName: "Sneha Patel", issueDate: "2025-04-28", dueDate: "2025-05-12", returnDate: null, status: "issued", fine: 0 },
  { id: 6, issueId: "ISS006", bookId: 7, memberId: 7, bookTitle: "Clean Code", memberName: "Rajesh Gupta", issueDate: "2025-04-15", dueDate: "2025-04-29", returnDate: null, status: "overdue", fine: 90 },
  { id: 7, issueId: "ISS007", bookId: 9, memberId: 1, bookTitle: "Harry Potter", memberName: "Rahul Sharma", issueDate: "2025-04-22", dueDate: "2025-05-06", returnDate: null, status: "issued", fine: 0 },
];

let nextBookId = books.length + 1;
let nextMemberId = members.length + 1;
let nextIssueId = issues.length + 1;
