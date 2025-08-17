import { getAllPosts, createPost, updatePost, deletePost } from './postsService.js';

const postsTableBody = document.getElementById("postsTableBody");
const postForm = document.getElementById("postForm");
const postModal = new bootstrap.Modal(document.getElementById("postModal"));
const btnAdd = document.getElementById("btnAdd");

let editMode = false;
let editingId = null;

async function loadPosts() {
    postsTableBody.innerHTML = `<tr><td colspan="3" class="text-center">جارٍ التحميل...</td></tr>`;
    const posts = await getAllPosts();
    postsTableBody.innerHTML = "";
    posts.forEach(post => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${post.title}</td>
            <td>${post.content}</td>
            <td class="text-center">
                <button class="btn btn-warning btn-sm me-1" data-id="${post.id}">
                    <i class="bi bi-pencil-square"></i>
                </button>
                <button class="btn btn-danger btn-sm" data-id="${post.id}">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        postsTableBody.appendChild(tr);
    });
}

// فتح المودال للإضافة
btnAdd.addEventListener("click", () => {
    editMode = false;
    editingId = null;
    postForm.reset();
    document.getElementById("postModalLabel").textContent = "إضافة منشور";
    postModal.show();
});

// حفظ المنشور (إضافة أو تعديل)
postForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!editMode) {
        await createPost({ title, content });
    } else {
        await updatePost(editingId, { title, content });
    }

    postModal.hide();
    loadPosts();
});

// تعديل المنشور
postsTableBody.addEventListener("click", async (e) => {
    if (e.target.closest(".btn-warning")) {
        const id = e.target.closest("button").dataset.id;
        const post = (await getAllPosts()).find(p => p.id === id);
        editingId = id;
        editMode = true;
        document.getElementById("title").value = post.title;
        document.getElementById("content").value = post.content;
        document.getElementById("postModalLabel").textContent = "تعديل منشور";
        postModal.show();
    }

    // حذف المنشور
    if (e.target.closest(".btn-danger")) {
        const id = e.target.closest("button").dataset.id;
        if (confirm("هل أنت متأكد من الحذف؟")) {
            await deletePost(id);
            loadPosts();
        }
    }
});

loadPosts();
