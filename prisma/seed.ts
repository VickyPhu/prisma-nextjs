import { db } from "./client";

async function main() {
	await db.user.upsert({
		where: { id: "1" },
		update: {},
		create: {
			id: "1",
			name: "Mysan",
			email: "mysan@gmail.com",
			emailVerified: false,
			updatedAt: new Date(),
			posts: {
				create: [
					{
						title: "Cats are fun!",
						content:
							"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem corrupti sit odio numquam labore nesciunt ullam fugit? Maxime animi, impedit suscipit iure maiores, similique non asperiores harum dolorum laborum iusto!",
					},
					{
						title: "I'm sleepy",
						content: "zzzzZZZZzzzzz zzzzzZZZZZzzzz",
					},
					{
						title: "Oooh what was that!",
						content: "I saw something move under the bed!",
					},
				],
			},
		},
	});

	await db.user.upsert({
		where: { id: "2" },
		update: {},
		create: {
			id: "2",
			name: "Anna",
			email: "anna@gmail.com",
			emailVerified: false,
			updatedAt: new Date(),
			posts: {
				create: [
					{
						title: "Tattoos are fun!",
						content:
							"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem corrupti sit odio numquam labore nesciunt ullam fugit? Maxime animi, impedit suscipit iure maiores, similique non asperiores harum dolorum laborum iusto!",
					},
				],
			},
		},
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
