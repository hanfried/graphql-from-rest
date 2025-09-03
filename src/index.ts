import { Axolotl } from '@aexol/axolotl-core';
import { Models } from '@/src/models.js';
import { graphqlYogaAdapter } from '@aexol/axolotl-graphql-yoga';
import fetch from 'node-fetch';

const { createResolvers } = Axolotl(graphqlYogaAdapter)<Models>();

const resolvers = createResolvers({
    Query: {
        todos: async () => {
            const response = await fetch('https://jsonplaceholder.typicode.com/todos')
//             console.log("todos", "response", response)
            const json = await response.json()
            return json
        },
        getTodoById: async(parent, args) => {
            console.log("parent", parent)
            const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${args.id}`)
//             console.log("getTodoById", args, "response", response)
            const json = await response.json()
            return json
        }
    },
    Mutation: {
        createTodo: async(parent, args) => {
            const response = await fetch(
                'https://jsonplaceholder.typicode.com/todos',
                {
                    method: "POST",
                    body: JSON.stringify(args.todo),
                    headers: {"Content-Type": "application/json"}
                }
            )
            const json = await response.json()
            return json
        },
        updateTodo: async(parent, args) => {
            const response = await fetch(
                `https://jsonplaceholder.typicode.com/todos/${args.id}`,
                {
                    method: "PUT",
                    body: JSON.stringify(args.todo),
                    headers: {"Content-Type": "application/json"}
                }
            )
            console.log("updateTodo", args, "response", response)
            const json = await response.json()
            return json
        },
        deleteTodo: async(parent, args) => {
            const response = await fetch(
                `https://jsonplaceholder.typicode.com/todos/${args.id}`,
                {
                    method: "DELETE",
                }
            )
            const json = await response.json()
            return !!json
        },
    },
});

// graphqlYogaAdapter(resolvers).listen(parseInt(process.env.PORT || '4000'), () => {
//   console.log('LISTENING to ' + process.env.PORT || '4000');
// });

import { adapter } from '@/src/axolotl.js';
// import resolvers from '@/src/resolvers.js';
// import directives from '@/src/directives.js';
// import scalars from '@/src/scalars.js';
//
adapter({
  resolvers,
//   scalars,
//   directives,
}).server.listen(parseInt(process.env.PORT || '4002'), () => {
  console.log('LISTENING to ' + (process.env.PORT || '4002'));
});
