import requests

'''
Un crawler de test, sa vedem cum putem parsa informatiile
'''

def main():
    r = requests.get("https://www.instagram.com/ubbcluj/")
    print(f"Status code la deschiderea paginii: {r.status_code}")


if __name__ == '__main__':
    main()
