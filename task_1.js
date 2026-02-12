/*Assessment Questions
1. What is the difference between synchronous and asynchronous file operations?
2. When should you use file streams instead of reading the entire file?
3. Explain the purpose of the ‘utf8’ encoding parameter in file operations.
4. What are the common error codes in file system operations and what do they mean?
5. How would you safely delete a directory with all its contents?
6. Explain the concept of piping in streams with an example.
7. Why is it important to handle errors in file operations?
8. What is the difference between writeFile and appendFile methods?*/

/*1️⃣ Difference Between Synchronous and Asynchronous File Operations
🔹 Synchronous (Sync)

Blocks the execution until the task is completed.

Code runs line by line.

Example: fs.readFileSync()*/
const fs = require('fs');
const data = fs.readFileSync('file.txt', 'utf8');
console.log(data);
console.log("Done");
/*🔹 Asynchronous (Async)
Non-blocking operations that return immediately and complete via callbacks or Promises.
Example: fs.readFile()*/    
fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
console.log("Done");

/*2️⃣ When to Use File Streams
Use file streams when dealing with large files to avoid loading the entire file into memory. Streams allow you to read or write data in chunks, which is more efficient for large files. For example, when processing a large log file, using a stream can help you read it line by line without consuming excessive memory.*/  
const stream = fs.createReadStream('bigfile.txt', 'utf8');

stream.on('data', (chunk) => {
  console.log(chunk);
});

/*3️⃣ Purpose of ‘utf8’ Encoding Parameter
The 'utf8' encoding parameter specifies that the file should be read or written using UTF-8 character encoding. This is important because it ensures that the text is correctly interpreted as characters rather than raw bytes. Without specifying the encoding, you might get a Buffer object instead of a string, which can lead to issues when processing text data.*/  
fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
}); 

/*4️⃣ Common Error Codes in File System Operations
- ENOENT: No such file or directory.
- EACCES: Permission denied.
- EEXIST: File already exists.
- EISDIR: Is a directory.
- EMFILE: Too many open files.*/    
/*5️⃣ Safely Deleting a Directory with All Its Contents
To safely delete a directory and all its contents, you can use the fs.rmdir() method with the recursive option set to true. This will remove the directory and all its files and subdirectories. Here's an example:*/  
fs.rmdir('myDirectory', { recursive: true }, (err) => {
  if (err) throw err;
  console.log('Directory deleted successfully!');
});         
/*6️⃣ Concept of Piping in Streams
Piping is a method of connecting the output of one stream to the input of another stream. This allows for efficient data transfer between streams without the need for intermediate buffering. For example, you can pipe a readable stream to a writable stream to copy a file:*/  
const readStream = fs.createReadStream('source.txt');
const writeStream = fs.createWriteStream('destination.txt');
readStream.pipe(writeStream);   
/*7️⃣ Importance of Handling Errors in File Operations
Handling errors in file operations is crucial because it allows you to gracefully manage issues that may arise, such as missing files, permission issues, or disk space problems. Proper error handling ensures that your application can respond appropriately, such as by logging the error, notifying the user, or attempting a recovery strategy, rather than crashing unexpectedly.*/
fs.readFile('nonexistent.txt', 'utf8', (err, data) => {
  if (err) 
    console.error('Error reading file:', err);
  else
    console.log(data);
});

/*8️⃣ Difference Between writeFile and appendFile Methods
- writeFile: This method writes data to a file, replacing the file if it already exists. If the file does not exist, it will be created. Example:*/  
fs.writeFile('file.txt', 'Hello, World!', (err) => {
  if (err) throw err;
  console.log('File written successfully!');
}   );  

/*- appendFile: This method appends data to the end of a file. If the file does not exist, it will be created. Example:*/
fs.appendFile('file.txt', '\nAppended text.', (err) => {
  if (err) throw err;
  console.log('Data appended successfully!');
}); 


