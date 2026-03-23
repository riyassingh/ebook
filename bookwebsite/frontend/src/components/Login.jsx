const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post("http://localhost:1000/api/v1/user/sign-in", {
            username,
            password,
        });

        console.log("Login response:", response.data);

        if (!response.data.isVerified) {
            alert("Please verify your email before logging in.");
            return;
        }

        // Rest of your login logic
        localStorage.setItem("token", response.data.token);
        navigate("/");
        
    } catch (error) {
        if (error.response?.status === 403) {
            toast.error("Please verify your email before logging in");
        } else {
            toast.error(error.response?.data?.message || "Login failed");
        }
    }
};