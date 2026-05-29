import Swal from "sweetalert2";

// login alert
export const showLoginAlert = (onLoginClick) => {
  return Swal.fire({
    title: "Login Required",
    text: "You need to login to continue",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Login",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#2563eb",
  }).then((result) => {
    if (result.isConfirmed) {
      onLoginClick();
    }
  });
};