const sendForm = () => {
    const form = document.querySelector(".modal");

    if (!form) {
        return;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const sendObj = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                body: JSON.stringify(sendObj),
                headers: {
                    "Content-type": "application/json; charset=UTF-8",
                },
            });

            if (!response.ok) {
                throw new Error('Ошибка сети: ${response.status}');
            }

            const json = await response.json();
            console.log(json);
            alert('Спасибо! Ваши данные успешно отправлены.');

        } catch (error) {
            console.error('Произошла ошибка при отправке:', error);
            alert(' Ошибка отправки данных: ${error.message}. Пожалуйста, попробуйте еще раз.');

        } finally {
            form.reset();
            console.log('Форма очищена');
        }
    });
};

sendForm();
