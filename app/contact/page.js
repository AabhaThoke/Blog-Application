const Contact = () => {
    return (
        <div className="max-w-2xl mx-auto mt-8 p-6 font-sans shadow-lg dark:border">
            <div className="flex items-center">
                <h1 className="text-3xl font-bold">Contact Us</h1>
                <div className="ml-4">
                    <img src="phone.png" alt="Contact Us" className="w-10 h-10 rounded-lg shadow-md" />
                </div>
            </div>

            <p className="mt-4">
                We would love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out to us.
            </p>
            <h2 className="mt-6 text-2xl font-semibold">Get in Touch</h2>
            <p className="mt-2">
                You can contact us via the following methods:
            </p>
            <ul className="mt-2 list-disc list-inside">
                <li>Email: <a href="mailto:info@example.com" className="text-blue-500">info@example.com</a></li>
                <li>Phone: <a href="tel:+1234567890" className="text-blue-500">+1 (234) 567-890</a></li>
                <li>Address: 123 Main St, Anytown, USA</li>
            </ul>
            <h2 className="mt-6 text-2xl font-semibold">Follow Us</h2>
            <p className="mt-2">
                Stay connected with us on social media:
            </p>
            <ul className="mt-2 list-disc list-inside">
                <li><a href="https://twitter.com/example" className="text-blue-500">Twitter</a></li>
                <li><a href="https://facebook.com/example" className="text-blue-500">Facebook</a></li>
                <li><a href="https://instagram.com/example" className="text-blue-500">Instagram</a></li>
            </ul>
            {/* <div className="mt-6">
                <img src="phone.png" alt="Contact Us" className="w-10 h-10 rounded-lg shadow-md" />
            </div> */}
        </div>
    );
};

export default Contact;
