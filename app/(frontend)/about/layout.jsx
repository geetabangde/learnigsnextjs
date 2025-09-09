import React from 'react';
function AboutLayout({ children }) {
    return (
        <div>
            <h1>About Layout</h1>
            <section>
                <h3>Service Layout</h3>
            </section>
            <h1>About Layout</h1>
            {children}
        </div>
    );
}



export default AboutLayout;
