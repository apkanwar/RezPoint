// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

export default function handler(req, res) {
    const data = [
        {
            "AuthorName": "Tom Cook",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 5,
            "Time": "10/19/2023 18:22:22",
            "ReviewContent": "Pleasure to Work With"
        },
        {
            "AuthorName": "Will Gates",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 4,
            "Time": "10/05/2023 17:28:07",
            "ReviewContent": "Did an Awesome Job!"
        },
        {
            "AuthorName": "Jon Smith",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 5,
            "Time": "09/21/2023 00:19:52",
            "ReviewContent": "Really helped my business when I was in a tight situation"
        },
        {
            "AuthorName": "Victoria Clark",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 4,
            "Time": "08/30/2023 18:14:39",
            "ReviewContent": "RezPoint was amazing. 100% would recommend"
        },
        {
            "AuthorName": "Alexis Collins",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 3,
            "Time": "08/03/2023 16:19:26",
            "ReviewContent": "It was okay, I expected more. But overall solid work."
        },
        {
            "AuthorName": "Leah Bowman",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 5,
            "Time": "06/15/2023 02:32:58",
            "ReviewContent": "Got my business up and running."
        },
        {
            "AuthorName": "Howard Cooper",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 5,
            "Time": "06/15/2023 02:32:58",
            "ReviewContent": "Customer Support and Quick Updates to the services are great."
        },
        {
            "AuthorName": "Sam Francis",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 5,
            "Time": "06/15/2023 02:32:58",
            "ReviewContent": "Some of the best in the business."
        },
        {
            "AuthorName": "Micheal Thomas",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 5,
            "Time": "06/15/2023 02:32:58",
            "ReviewContent": "Was skeptical at first, but cannot beat their price to performance ratios."
        },
        {
            "AuthorName": "Sean Laurence",
            "ProfileImage": "/profile_placeholder.jpg",
            "Rating": 4,
            "Time": "06/15/2023 02:32:58",
            "ReviewContent": "Has a pleasure to have them work with us"
        }
    ]
    res.status(200).json({ data })
}