FROM node:20

RUN useradd -m meteor -d /home/meteor

USER meteor

RUN npx meteor@3.0.3

RUN mkdir /home/meteor/app

WORKDIR /home/meteor/app

CMD [ "bash", "start.sh" ]
