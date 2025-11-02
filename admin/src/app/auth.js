export const auth = {
  get token() {
    return localStorage.getItem("admintoken");
  },
  set token(v) {
    v ? localStorage.setItem("admintoken", v) : localStorage.removeItem("admintoken");
  },
  isAuthed() {
    return !!localStorage.getItem("admintoken");
  },
  logout() {
    localStorage.removeItem("admintoken");
  },
};
