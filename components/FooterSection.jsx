export default function FooterSection() {   
    return(
        <div className="bg-blue-600 text-white p-6 flex flex-col md:flex-row justify-between items-center">
            <ul>
                <li>
                    <h3>Adrees: plot On 123 Block 8 dastageer, Karachi, Sindh, Pakistan</h3>
                </li>
                <li>
                    <h3>Phone: +92 123 4567890</h3>
                </li>
                <li>
                    <h3>Email:Hammadrizwan@gamil.com</h3>
                </li>
            </ul>
            <ul className="w-1/3 text-white ">
                <li>
                    <h3>About </h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus magni temporibus, facilis quidem voluptatem in fugiat doloribus doloremque ad modi?</p>
                </li>
                <li>
                    <h3>© 2025 HammadsBlog. All rights reserved.</h3>
                </li>
            </ul>
        </div>
    );
} 