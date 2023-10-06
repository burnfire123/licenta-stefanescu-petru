import asyncio


def run():
    ...


async def main():
    while True:
        run()
        await asyncio.sleep(1)


if __name__ == "__main__":
    asyncio.run(main())
