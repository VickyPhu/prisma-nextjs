import { db } from "./client";

async function main() {
  await db.post.upsert({
    where: { id: 1 },
    create: {
      title: "Cats are fun!",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem corrupti sit odio numquam labore nesciunt ullam fugit? Maxime animi, impedit suscipit iure maiores, similique non asperiores harum dolorum laborum iusto!",
      author: "Mysan",
    },
    update: {},
  });

  await db.post.upsert({
    where: { id: 2 },
    create: {
      title: "Tattoos are fun!",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem corrupti sit odio numquam labore nesciunt ullam fugit? Maxime animi, impedit suscipit iure maiores, similique non asperiores harum dolorum laborum iusto!",
      author: "Anna",
    },
    update: {},
  });
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
