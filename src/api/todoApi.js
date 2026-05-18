// 🌟 본인의 학번으로 수정하세요!
const STUDENT_CODE = "20213349";
 
// 스웨거에 나와있는 서버 주소로 수정하세요!
const BASE_URL = "https://congachu.dev";
 
const todoApi = {
  // 1. 할 일 조회 (GET /api/todos)
  getTodos: async () => {
    console.log("GET: 할 일 목록 조회 호출됨");
    const response = await fetch(`${BASE_URL}/api/todos?code=${STUDENT_CODE}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch todos: ${response.status}`);
    }
    return response.json();
  },
 
  // 2. 할 일 생성 (POST /api/todos)
  createTodo: async (content) => {
    console.log("POST: 할 일 생성 호출됨", content);
    const response = await fetch(`${BASE_URL}/api/todos?code=${STUDENT_CODE}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: content }),
    });
    if (!response.ok) {
      throw new Error(`Failed to create todo: ${response.status}`);
    }
    return response.json();
  },
 
  // 3. 완료 상태 변경 (POST /api/todos/{id})
  toggleTodo: async (id, completed) => {
    console.log("POST: 완료 상태 변경 호출됨", id);
    const response = await fetch(`${BASE_URL}/api/todos/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !completed }),
    });
    if (!response.ok) {
      throw new Error(`Failed to toggle todo: ${response.status}`);
    }
    return response.json();
  },
 
  // 4. 할 일 삭제 (DELETE /api/todos/{id})
  deleteTodo: async (id) => {
    console.log("DELETE: 할 일 삭제 호출됨", id);
    const response = await fetch(`${BASE_URL}/api/todos/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Failed to delete todo: ${response.status}`);
    }
  },
};
 
export default todoApi;