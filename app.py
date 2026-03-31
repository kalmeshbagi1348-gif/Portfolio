from flask import Flask, render_template, request, redirect, send_from_directory
import mysql.connector
import os

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'

# create folder if not exists
if not os.path.exists('uploads'):
    os.makedirs('uploads')

# DB
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="kal1348",
    database="portfolio"
)

cursor = db.cursor(dictionary=True)

@app.route('/upload', methods=['POST'])
def upload():
    file = request.files['file']
    title = request.form['title']

    filename = file.filename
    file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))

    cursor.execute(
        "INSERT INTO projects (title, file_path, type) VALUES (%s, %s, %s)",
        (title, filename, file.content_type)
    )
    db.commit()

    return redirect('/projects')

@app.route('/')
def home():
    return render_template("index.html")

@app.route('/education')
def education():
    cursor.execute("SELECT * FROM education WHERE id=1")
    data = cursor.fetchone()
    return render_template("education.html", edu=data['content'])

@app.route('/projects')
def projects():
    cursor.execute("SELECT * FROM projects")
    data = cursor.fetchall()
    return render_template("projects.html", projects=data)

@app.route('/admin')
def admin():
    return render_template("admin.html")

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory('uploads', filename)

if __name__ == '__main__':
    print("Server starting...")
    app.run(host='127.0.0.1', port=5000, debug=True)