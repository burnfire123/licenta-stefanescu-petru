from html.parser import HTMLParser

import requests
from requests.exceptions import InvalidSchema

'''
Un crawler de test, sa vedem cum putem parsa informatiile
'''


class MyHTMLParser(HTMLParser):

    def __init__(self, *, convert_charrefs: bool = ...) -> None:
        super().__init__(convert_charrefs=convert_charrefs)
        self.__links = set()

    def handle_starttag(self, tag: str, attrs: list) -> None:
        # print(tag)
        for attr in attrs:
            if attr and attr[1] and "http" in attr[1]:
                self.__links.add(attr[1])

    def get_links(self):
        return self.__links


class Crawler:

    def __init__(self, initial_link: str) -> None:
        super().__init__()
        self.__initial_link: str = initial_link

    def __crawl(self, link):
        r = requests.get(link)
        print(f"{r.status_code} {link}.")
        parser = MyHTMLParser()
        parser.feed(r.text)
        for l in parser.get_links():
            try:
                self.__crawl(l)
            except InvalidSchema:
                print("Un document nu respecta schema XML. Probabil e un script")

    def execute(self):
        self.__crawl(self.__initial_link)


def main():
    # crawler = Crawler("https://www.monitorulsv.ro/Politic-local/")
    crawler = Crawler("https://www.libertatea.ro/")
    crawler.execute()


if __name__ == '__main__':
    main()
