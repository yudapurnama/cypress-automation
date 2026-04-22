describe('JSONPlaceholder API Testing', () => {
    const baseUrl = 'https://jsonplaceholder.typicode.com'

    it('GET - list all users', () => {
        cy.request('GET', `${baseUrl}/users`).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body[0]).to.have.property('name')
        })
    })

    it('GET - get single user details', () => {
        cy.request('GET', `${baseUrl}/users/1`).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.name).to.eq('Leanne Graham')
            expect(response.body.email).to.eq('Sincere@april.biz')
        })
    })

    it('POST - create a new post', () => {
        const newPost = {
            title: 'Automated Test Post',
            body: 'This is a test post created using Cypress API testing.',
            userId: 1
        }

        cy.request('POST', `${baseUrl}/posts`, newPost).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('title', newPost.title)
            expect(response.body).to.have.property('id') // JSONPlaceholder returns a new ID
        })
    })

    it('DELETE - remove a post', () => {
        cy.request('DELETE', `${baseUrl}/posts/1`).then((response) => {
            expect(response.status).to.eq(200)
        })
    })
})
