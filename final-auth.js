// Clerk Authentication - Fixed
window.addEventListener('load', async () => {
    if (window.Clerk) {
        try {
            await window.Clerk.load({
                publishableKey: 'pk_test_YWR2YW5jZWQtcGVnYXN1cy00LmNsZXJrLmFjY291bnRzLmRldiQ'
            });
            
            const signInBtn = document.getElementById('sign-in-btn');
            const signedOutDiv = document.getElementById('clerk-signed-out');
            const signedInDiv = document.getElementById('clerk-signed-in');
            const userButtonDiv = document.getElementById('clerk-user-button');
            
            if (window.Clerk.user) {
                // User is signed in
                signedOutDiv?.classList.add('hidden');
                signedInDiv?.classList.remove('hidden');
                
                if (userButtonDiv) {
                    window.Clerk.mountUserButton(userButtonDiv, {
                        appearance: {
                            elements: {
                                userButtonAvatarBox: 'w-8 h-8',
                                userButtonPopoverCard: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                            }
                        }
                    });
                }
            } else {
                // User is signed out
                signedOutDiv?.classList.remove('hidden');
                signedInDiv?.classList.add('hidden');
            }
            
            signInBtn?.addEventListener('click', () => {
                window.Clerk.openSignIn({
                    appearance: {
                        elements: {
                            formButtonPrimary: 'bg-primary hover:bg-primary/90',
                            card: 'shadow-xl',
                            headerTitle: 'text-primary',
                            socialButtonsBlockButton: 'border-primary text-primary hover:bg-primary hover:text-white'
                        }
                    }
                });
            });
            
        } catch (error) {
            console.error('Clerk initialization error:', error);
        }
    }
});