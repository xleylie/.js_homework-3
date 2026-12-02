const books = [
  { title: 'Мастер и Маргарита', author: 'Булгаков', year: 1967, pages: 480, isRead: false },
  { title: 'Преступление и наказание', author: 'Достоевский', year: 1866, pages: 672, isRead: true },
  { title: 'Война и мир', author: 'Толстой', year: 1869, pages: 1225, isRead: false },
  { title: 'Собачье сердце', author: 'Булгаков', year: 1925, pages: 128, isRead: true },
  { title: 'Евгений Онегин', author: 'Пушкин', year: 1833, pages: 224, isRead: false }
];

function addBook(books, title, author, year, pages){
  books.push({title, author, year, pages, isRead: false});
  return books;
}

function printBooks(books){
  for(let i = 0; i<books.length; i++){
    const book=books[i];
    console.log(`${i + 1}. ${book.title} — ${book.author}, ${book.year}`);
  }
  return books;
}

function countRead(books){
  let count=0;
  for(const book of books){
    if(book.isRead){
      count++;
    }
  }
  return count;
}

function findBooks(books, query){
  const q=query.toLowerCase();
  const result=[];
  for(const book of books) {
    if(book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q)){
      result.push(book);
    }
  }
  return result;
}

function oldestBook(books){
  let oldest=books[0];
  for (const book of books){
    if(book.year<oldest.year) {
      oldest = book;
    }
  }
  return oldest;
}

function averagePages(books) {
  let totalPages=0;
  for(const book of books){
    totalPages+=book.pages;
  }
  return Math.round(totalPages/books.length);
}


function markRead(books, title){
  for(const book of books){
    if(book.title===title){
      book.isRead=true;
      break;
    }
  }
  return books;
}

function borrowBook(book){
  const due = new Date();
  due.setDate(due.getDate() + 14);
  book.due = due;
  return book;
}

function isOverdue(book){
  return book.due!== undefined && new Date()>book.due;
}

function bookOfTheDay(books){
  const i = Math.floor(Math.random() * books.length);
  console.log('Книга дня:', books[i].title);
  setTimeout(() => console.log('📚 Не забудь вернуть!'), 3000);
}

//проверка 
printBooks(books);
console.log(countRead(books));          
console.log(findBooks(books, 'булгаков'));
console.log(oldestBook(books).title);   
console.log(averagePages(books));       
markRead(books, 'Собачье сердце');
borrowBook(books[0]);
console.log(isOverdue(books[0]));       
console.log(isOverdue(books[1]));       
bookOfTheDay(books);