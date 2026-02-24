export function useUsername() {
  const getUsername = () => localStorage.getItem("username");

  const setUsername = (name) => {
    localStorage.setItem("username", name);
  };

  const clearUsername = () => {
    localStorage.removeItem("username");
  };

  return { getUsername, setUsername, clearUsername };
}
