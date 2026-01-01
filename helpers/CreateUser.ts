export const registerUser = async (formData: FormData) => {
    try {
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');

        if (!name || !email || !password) {
            console.error("All fields are required");
            return;
        }

        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Something went wrong');
        }

        const data = await response.json();
        console.log("User created:", data);
        alert("User created successfully!");

    } catch (error: any) {
        console.error("Registration failed:", error);
        alert(error.message);
    }
};
