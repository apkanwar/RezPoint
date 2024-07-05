// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

export default function handler(req, res) {
    const data = [
        {
            id: 1,
            title: 'Step 1',
            image: '/Stag.svg',
            info: 'A deer or true deer is a hoofed ruminant ungulate of the family Cervidae. It is divided into subfamilies Cervinae and Capreolinae.',
            prevStep: 3,
            nextStep: 2
        },
        {
            id: 2,
            title: 'Step 2',
            image: '/Bear.svg',
            info: 'Bears are carnivoran mammals of the family Ursidae. They are classified as caniforms, or doglike carnivorans. Although only eight species of bears are extant, they are widespread throughout most of the Northern Hemisphere.',
            prevStep: 1,
            nextStep: 3
        },
        {
            id: 3,
            title: 'Step 3',
            image: '/Rabbit.svg',
            info: "Rabbits are small mammals in the family Leporidae, which is in the order Lagomorpha. The European rabbit, Oryctolagus cuniculus is the ancestor of the world's hundreds of breeds of domestic rabbit.",
            prevStep: 2,
            nextStep: 1,
        }
    ]
    res.status(200).json({ data })
}