const Navbar =()=>{
    const list =[
     
           {
            text: "Home",
            href: "/home"
        },
           {
            text: "Contact",
            href: "/contact"
        },
           {
            text: "Offers",
            href: "/offers"
        },
           {
            text: "Services",
            href: "/services"
        },
    ];
return (
    <nav style={
        {
            width: "100%",
            padding: "8px 10px",
            backgroundColor: "gray",
            borderRadius: "10px",
            display: "flex",
            justifyContent: "space-between",
        }
    }>
        <h1>My App</h1>
        <ul style={
            {
                display: "flex",
                gap: "8px",
                alignItems: "center"
            }
        }>
           {list.map((item)=>(
            <li style={{listStyleType: "none"}} key={item.href}>
               <link style={{textDecoration: "none", color: "white"}} href={item.href}>{item.text}</link>
            </li>
           ))}
        </ul>
    </nav>
)
}

export default Navbar;