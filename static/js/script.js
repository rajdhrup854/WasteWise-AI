
const form = document.getElementById("itemForm");
const inventory = document.getElementById("inventory");

// Calculate days remaining until expiry
function getDaysLeft(expiryDate) {
    const [year, month, day] = expiryDate.split("-").map(Number);

    const expiry = new Date(year, month - 1, day);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return Math.round(
        (expiry - today) / (1000 * 60 * 60 * 24)
    );
}

// Load food inventory
async function loadItems() {
    try {
        const response = await fetch("/api/items");

        if (!response.ok) {
            throw new Error("Unable to load inventory");
        }

        const items = await response.json();

        inventory.innerHTML = "";

        document.getElementById("totalItems").textContent = items.length;

        let expiring = 0;
        let expired = 0;

        if (items.length === 0) {
            inventory.textContent = "No food items added yet.";
        }

        items.forEach(item => {
            const days = getDaysLeft(item.expiry_date);

            let status = "Fresh";

            if (days < 0) {
                status = "Expired";
                expired++;
            } else if (days <= 3) {
                status = "Expiring Soon";
                expiring++;
            }

            const card = document.createElement("div");
            card.className = "item";

            const details = document.createElement("div");

            const title = document.createElement("strong");
            title.textContent = item.name;

            const info = document.createElement("small");

            info.textContent =
                `${item.quantity} kg | ${item.category} | ${status}`;

            details.append(
                title,
                document.createElement("br"),
                info
            );

            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";

            deleteButton.onclick = () => deleteItem(item.id);

            card.append(details, deleteButton);

            inventory.appendChild(card);
        });

        document.getElementById("expiringItems").textContent = expiring;
        document.getElementById("expiredItems").textContent = expired;

    } catch (error) {
        inventory.textContent = "Unable to load inventory.";
        console.error(error);
    }
}

// Add food item
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const data = new URLSearchParams({
        name: document.getElementById("name").value,
        quantity: document.getElementById("quantity").value,
        expiry_date: document.getElementById("expiry").value,
        category: document.getElementById("category").value
    });

    try {
        const response = await fetch("/items", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: data
        });

        if (!response.ok) {
            throw new Error("Could not add food item");
        }

        form.reset();

        await loadItems();

    } catch (error) {
        alert("Unable to add food item.");
        console.error(error);
    }
});

// Delete food item
async function deleteItem(id) {
    try {
        const response = await fetch(`/items/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete item");
        }

        await loadItems();

    } catch (error) {
        alert("Unable to delete food item.");
        console.error(error);
    }
}

// Gemini AI inventory analysis
document.getElementById("analyzeBtn").addEventListener("click", async function() {
    const insights = document.getElementById("insights");
    const button = document.getElementById("analyzeBtn");

    button.disabled = true;
    insights.textContent = "Gemini AI is analysing your inventory...";

    try {
        const response = await fetch("/api/analyze");

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "AI analysis failed");
        }

        insights.innerHTML = DOMPurify.sanitize(
    marked.parse(data.analysis)
);
insights.classList.add("ai-report");

    } catch (error) {
        insights.textContent = "Unable to generate AI analysis. Please try again.";
        console.error(error);

    } finally {
        button.disabled = false;
    }
});

// Initial dashboard loading
loadItems();
