import {gql, GraphQLClient} from "graphql-request";

export const test = async () => {
    const client = new GraphQLClient('http://localhost:4000');

    const query = gql`
        query GetUser($id: ID!) {
            user(id: $id) {
                id
                name
                email
            }
        }
    `;

    // noinspection UnnecessaryLocalVariableJS
    const data = await client.request(query);

    return data;
}