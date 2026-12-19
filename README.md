# 🐧 Linux Assignments

A collection of my Linux coursework at **Dezyne École College**: basic terminal commands, file and directory handling, and Bash shell scripts, all in one repository. It also includes an interactive web page (hosted on Firebase) that presents every assignment with its commands and outputs.

**🌐 Live demo:** https://priyansh-linux-project.web.app

---

## 📚 What's Inside

| Assignment | Topic | Type |
|-----------|-------|------|
| 1 | Navigating directories, creating and listing files (23 questions) | Commands |
| 2 | File creation, viewing, copying, moving and more (25 questions) | Commands |
| 3 | Sum of the digits of a three-digit number | Shell script |
| 4 | Total marks and percentage for 3 subjects | Shell script |
| 5 | Largest of two numbers | Shell script |
| 6 | Eldest and youngest of three ages, and their difference | Shell script |
| 7 | Simple calculator using `case` (`+`, `-`, `*`, `/`) | Shell script |
| 8 | Factorial of a number | Shell script |
| 9 | Reverse of a number | Shell script |
| 10 | Sort 10 numbers in ascending order (bubble sort with arrays) | Shell script |
| 11 | Count the prime numbers among 10 inputs | Shell script |
| 12 | Concatenate two strings | Shell script |
| 13 | Convert a string to upper and lower case | Shell script |
| 14 | Check whether a number is an Armstrong number | Shell script |

Assignments 1 and 2 are command-line exercises, documented in the PDF and on the web page. Assignments 3 to 14 are Bash scripts.

---

## 🗂️ Repository Structure

```
Linux-Assignments/
├── Assignments/                       # Bash scripts for Assignments 3–14
│   ├── Assi3.sh
│   ├── ...
│   └── Assi14.sh
├── Linux-Assignments-Web-Page/        # Showcase website (Firebase Hosting)
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── data.js                        # All assignment content lives here
│   ├── firebase.json
│   └── public/                        # Deployed copy of the site
└── Priyansh Jain Linux Assignments.pdf  # Full written assignments with outputs
```

---

## 🚀 Running the Scripts

You need a Linux, macOS or WSL terminal, or Git Bash on Windows.

```bash
# Clone the repository
git clone https://github.com/priyanshjain08/Linux-Assignments.git
cd Linux-Assignments/Assignments

# Make a script executable and run it
chmod +x Assi8.sh
./Assi8.sh
```

You can also run a script directly with Bash:

```bash
bash Assi8.sh
```

### Example

```text
$ bash Assi8.sh
Enter a Number
5
Factorial of 5 is 120
```

> Some scripts were written on Windows and have CRLF line endings. If you see errors like `$'\r': command not found`, convert them first:
> ```bash
> sed -i 's/\r$//' *.sh
> ```

---

## 🌐 The Showcase Web Page

The site has a desktop-style interface. Open any assignment from the dock to see each question, its command or script, and the recorded output.

To view it locally, open `Linux-Assignments-Web-Page/index.html` in your browser, or serve the folder:

```bash
cd Linux-Assignments-Web-Page
python3 -m http.server 8000
# then visit http://localhost:8000
```

To add or edit assignments, change `data.js`. The page updates itself.

### Deploying to Firebase

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only hosting
```

---

## 🧠 Concepts Covered

- Basic navigation and file management commands (`pwd`, `ls`, `cd`, `mkdir`, and others)
- Reading user input with `read`
- Arithmetic with `$(( ))`
- Conditionals: `if / elif / else`, `case`
- Loops: `while`, `for`
- Arrays and sorting
- String handling with `tr` and concatenation
- Number logic: digit sums, reversal, factorials, primes, Armstrong numbers

---

## 🛠️ Tech Stack

- **Bash** for the scripts
- **HTML, CSS and JavaScript** for the showcase page
- **Firebase Hosting** for deployment

---

## 👤 Author

**Priyansh Jain**
GitHub: [@priyanshjain08](https://github.com/priyanshjain08)

---

⭐ If you found this useful, consider giving the repo a star!
