import re
from html.parser import HTMLParser
from time import sleep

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
    def __init__(self, initial_link: str, blacklist_links: [str]) -> None:
        super().__init__()
        self.__blacklist_links: [str] = blacklist_links
        self.__initial_link: str = initial_link
        self.__all_visited_links = set()

    def __crawl(self, link):
        r = requests.get(link)
        sleep(0.1)
        print(f"{r.status_code} {link}.")
        print(self.__all_visited_links)
        if r.status_code == 200:
            parser = MyHTMLParser()
            parser.feed(r.text)
            parser_links = parser.get_links()
            self.__all_visited_links.add(link)
            for lnk in parser_links:
                try:
                    if self.__verify_link(lnk):
                        self.__crawl(lnk)
                except InvalidSchema:
                    print("Un document nu respecta schema XML. Probabil e un script")

    def execute(self):
        self.__crawl(self.__initial_link)

    def __verify_link(self, link) -> bool:
        # print(list(filter(lambda l: link in l or l in link, self.__blacklist_links)))
        try:
            if link.index(self.__initial_link) != 0:  # gaseste linkul in alta parte decat la inceput
                return False
        except ValueError:
            return False  # nu il gaseste deloc
        if link in self.__all_visited_links:  # am parcurs deja linkul
            return False
        return True


def main():
    # crawler = Crawler("https://www.monitorulsv.ro/Politic-local/")
    crawler = Crawler("https://www.libertatea.ro/", ["twitter.com", "w3.org"])
    crawler.execute()


if __name__ == '__main__':
    main()
